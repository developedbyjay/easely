# Easely

> AI-powered storefront generator. Merchants describe a store in plain English; Easely uses an LLM to generate a branded storefront blueprint and a starter product catalogue, then renders it as a live, customizable store.

Easely is a **pnpm monorepo** with a Next.js frontend and a separate Express REST API. Heavy AI generation work runs asynchronously through a BullMQ queue so the API stays responsive.

---

## Table of Contents

- [Architecture](#architecture)
- [Tech Stack](#tech-stack)
- [Monorepo Layout](#monorepo-layout)
- [Getting Started](#getting-started)
- [Environment Variables](#environment-variables)
- [Data Model](#data-model)
- [AI / LLM Integration](#ai--llm-integration)
- [Async Store Generation (BullMQ)](#async-store-generation-bullmq)
- [API Reference](#api-reference)
- [Authentication](#authentication)
- [Deployment](#deployment)
- [Known Gaps & Limitations](#known-gaps--limitations)

---

## Architecture

The frontend and backend are **two separate deployable services** (this is **not** a single Next.js app using API routes).

```
Next.js (apps/web) ──HTTP/JSON (Bearer JWT)──► Express API (apps/api) ──► MongoDB
                                                     │
                                                     ├──► BullMQ ──► Redis ──► Worker ──► Groq LLM
                                                     │                                └──► Unsplash
                                                     └──► AWS S3 / CloudFront (image storage + signed CDN)
```

| Layer | Component | Role |
| --- | --- | --- |
| Web/UI | Next.js (App Router) | Merchant dashboard + public storefront rendering |
| API | Express.js REST API (`/v1`) | Controllers, validation, JWT auth, file handling |
| Database | MongoDB + Mongoose | Persistent storage (db name: `easely`) |
| Queue | BullMQ | Async store-generation jobs |
| Cache/Store | Redis | BullMQ backing store + generic client |
| AI | Groq (`llama-3.3-70b-versatile`) | Store blueprint + product generation |
| Images | Unsplash API | Product image enrichment |
| Storage | AWS S3 + CloudFront | Uploaded images (resized with `sharp`), signed delivery |

> The BullMQ worker is started **in the same process as the API** (`createStoreGenerationWorker()` in `apps/api/src/index.ts`), not as a separate worker service.

---

## Tech Stack

### Frontend — `apps/web`
- **Next.js** ^16.2.4 (App Router) · **React** ^19.2.5
- **@tanstack/react-query** ^5.99.2 (server state) · **zustand** ^5.0.12 + **immer** (client state)
- **Tailwind CSS** ^4.2.4 · **framer-motion** ^12.38.0 · **lucide-react** · **sonner** · **canvas-confetti**
- **zod** ^4.3.6

### Backend — `apps/api`
- **Express** ^4.18.2 · **express-validator** ^7.3.2
- **mongoose** ^9.4.1 (MongoDB ODM)
- **groq-sdk** ^1.1.2 (LLM)
- **bullmq** ^5.76.6 + **redis** ^4.6.13
- **jsonwebtoken** ^9.0.3 + **bcrypt** ^6.0.0 + **cookie-parser** (auth)
- **multer** ^2.1.1 + **sharp** ^0.34.5 (uploads/resize) · **@aws-sdk/** S3 + CloudFront
- **helmet**, **cors**, **compression**, **slugify**

### Tooling
- **TypeScript** ^5.4 · **ESLint** ^8.56 · **pnpm** workspaces
- API dev via `tsx`, build via `tsup` (ESM → `dist/index.mjs`)

---

## Monorepo Layout

```
.
├── apps/
│   ├── api/                # Express REST API + BullMQ worker
│   │   └── src/
│   │       ├── controllers/   # auth, merchant, store, product, theme
│   │       ├── models/        # Mongoose schemas
│   │       ├── routes/v1/     # route definitions
│   │       ├── services/      # store.blueprint.ts, product.blueprint.ts (AI)
│   │       ├── workers/       # store-generation.worker.ts
│   │       ├── middlewares/   # authentication, validation
│   │       └── utils/         # jwt, database, queue-config, file-service, cors
│   └── web/                # Next.js frontend
│       ├── app/               # routes: dashboard, login, register, store/[slug]
│       ├── components/        # dashboard UI
│       ├── hooks/             # react-query queries/mutations
│       ├── lib/               # request client, helpers
│       ├── store/             # zustand stores
│       └── templates/         # storefront templates
├── packages/
│   └── shared-types/       # shared TypeScript DTOs/types
├── render.yaml             # Render.com deploy config
└── pnpm-workspace.yaml
```

---

## Getting Started

### Prerequisites
- Node.js (LTS) + **pnpm** (via `corepack enable`)
- A running **MongoDB** instance
- A running **Redis** instance (e.g. `docker run -d --name redis -p 6379:6379 redis:latest`)
- API keys: **Groq**, **Unsplash**, and **AWS** (S3 + CloudFront)

### Install
```bash
corepack enable
pnpm install
```

### Configure
Create `apps/api/.env` and `apps/web/.env.local` (see [Environment Variables](#environment-variables)).

### Run (dev)
```bash
# from repo root — runs all workspaces in parallel
pnpm dev

# or individually
pnpm --filter @easely/api dev      # Express API (default http://localhost:4000)
pnpm --filter @easely/web dev      # Next.js app (default http://localhost:3000)
```

### Other scripts
```bash
pnpm build        # build all workspaces
pnpm lint         # eslint
pnpm typecheck    # tsc --noEmit across workspaces
```

---

## Environment Variables

> ⚠️ Never commit real secrets. `apps/api/.env` holds live credentials (including an AWS CloudFront RSA private key) and must stay gitignored. Rotate any key that has been exposed.

### `apps/api/.env` (names only)
```
# Server
CORS_ORIGIN, PORT, NODE_ENV

# Database
MONGO_URI

# Auth
JWT_ACCESS_SECRET, JWT_EXPIRES_IN

# AI / Images
GROQ_API_KEY
UNSPLASH_ACCESS_KEY, UNSPLASH_SECRET_KEY, UNSPLASH_API_URL

# Redis / Queue
REDIS_URL, REDIS_HOST, REDIS_PORT, REDIS_DB, REDIS_PASSWORD (optional)
QUEUE_CONCURRENCY

# AWS S3 + CloudFront
AWS_S3_BUCKET_NAME, AWS_REGION, AWS_ACCESS_KEY_ID, AWS_SECRET_ACCESS_KEY
AWS_CLOUDFRONT_URL, AWS_CLOUDFRONT_KEY_PAIR_ID, AWS_CLOUDFRONT_DISTRIBUTION_ID, AWS_CLOUDFRONT_PRIVATE_KEY
```

### `apps/web/.env.local`
```
NEXT_PUBLIC_API_URL    # base URL of the Express API
API_TIMEOUT            # request timeout in ms (default 10000)
```

---

## Data Model

MongoDB database `easely`. Five Mongoose models (all with `timestamps: true`).

| Model | Collection represents | Key fields | Relationships |
| --- | --- | --- | --- |
| **Merchant** | Authenticated store owner (only user type) | `email` (unique), `password` (bcrypt), `name`, `stores[]` | 1‑to‑many → Store |
| **Store** | A storefront | `merchantId`, `businessName`, `slug` (unique), `category`, `tone`, `templateKey`, `hero`, `theme`, `layout`, `content`, `customTemplate`, `status` (draft/published), `analytics{views,revenue,conversions}` | belongs to Merchant; index `{ merchantId: 1 }` |
| **Product** | Catalogue item | `storeId`, `name`, `description`, `price`, `category`, `productType`, `images[]`, `stock`, `badge[]`, `currency` (def `USD`), `isCustomProduct` | many‑to‑one → Store |
| **StoreTheme** | Visual page/section builder config | `storeId` (unique), `pages[]` (key, title, sections[]), `updatedBy` | 1‑to‑1 with Store |
| **GenerationJob** | Async generation job ledger | `merchantId`, `prompt`, `storeId`, `parsedBlueprint`, `status` (pending/running/completed/failed), `errorMessage` | belongs to Merchant; produces a Store |

---

## AI / LLM Integration

- **Provider:** Groq · **Model:** `llama-3.3-70b-versatile` · **Endpoint:** `chat.completions.create`
- **Response format:** `response_format: { type: "json_object" }`, `temperature: 0.7`
- Two AI services, both with a JSON-Schema-constrained system prompt:
  - **`services/store.blueprint.ts`** → `generateStoreBlueprint(prompt)`: produces business name, category, tone, template, hero copy, theme palette/fonts, layout sections, and section content.
  - **`services/product.blueprint.ts`** → `generateProductsFromPrompt(prompt)`: produces exactly 5 products, then enriches images via the Unsplash API.
- **Robustness:** every AI response is `JSON.parse`d and **re-sanitized against allow-lists**; on any error or empty response it falls back to deterministic, rule-based defaults (keyword regex on the prompt). The system never hard-fails on a bad LLM response.

---

## Async Store Generation (BullMQ)

- **Queue / job name:** `store-generation` (single queue, single job type).
- **Trigger:** `POST /v1/store/create-store-from-prompt` creates a `GenerationJob` (pending) and enqueues the job, returning **`202 Accepted`** with a `jobId`.
- **Worker steps** (`workers/store-generation.worker.ts`), with progress reporting `10 → 40 → 60 → 75 → 90 → 100`:
  1. Mark job `running`.
  2. Generate store blueprint (Groq).
  3. Generate products (Groq + Unsplash).
  4. Ensure unique slug.
  5. Create `Store` (draft) + push ref onto `Merchant.stores`.
  6. Create products.
  7. Update `GenerationJob` → `completed` (or `failed` + `errorMessage`).
- **Concurrency:** `QUEUE_CONCURRENCY` (default **2**).
- **Retries:** 3 attempts, exponential backoff (2s), `removeOnComplete`/`removeOnFail`.
- **Completion notification:** the frontend **polls** `GET /v1/store/generation/:jobId/status` every 2s (no WebSocket/SSE).

---

## API Reference

Base prefix: `/v1`. `auth` = requires `Authorization: Bearer <jwt>`.

### Auth
| Method | Path | Description | Auth |
| --- | --- | --- | --- |
| POST | `/v1/auth/register` | Create merchant, issue JWT | — |
| POST | `/v1/auth/login` | Authenticate, issue JWT | — |
| DELETE | `/v1/auth/logout` | Clear auth cookie | ✅ |

### Merchant
| Method | Path | Description | Auth |
| --- | --- | --- | --- |
| GET | `/v1/merchant/profile` | Current merchant profile | ✅ |

### Stores
| Method | Path | Description | Auth |
| --- | --- | --- | --- |
| GET | `/v1/store/get-all` | List merchant's stores | ✅ |
| GET | `/v1/store/:identifier/get-by-id` | Get store by id | ✅ |
| GET | `/v1/store/:identifier/get-by-slug` | Public storefront fetch (increments views) | — |
| PATCH | `/v1/store/:storeId/status` | Set draft/published | ✅ |
| PATCH | `/v1/store/:storeId/theme` | Update theme | ✅ |
| PATCH | `/v1/store/:storeId/hero` | Update hero copy | ✅ |
| PATCH | `/v1/store/:storeId/template` | Switch template | ✅ |
| PATCH | `/v1/store/:storeId/content` | Update section content | ✅ |
| PATCH | `/v1/store/:storeId/custom-template` | Save custom template | ✅ |
| POST | `/v1/store/create-store-from-prompt` | Queue AI generation (202) | ✅ |
| DELETE | `/v1/store/:storeId/delete` | Delete store + S3 images | ✅ |
| GET | `/v1/store/generation/:jobId/status` | Poll job status | ✅ |
| GET | `/v1/store/generation/list/all` | List generation jobs | ✅ |
| GET | `/v1/store/:storeId/analytics` | Store analytics | ✅ |

### Products
| Method | Path | Description | Auth |
| --- | --- | --- | --- |
| GET | `/v1/product/:storeId/get-all` | List products (signed image URLs) | — |
| GET | `/v1/product/:productId/get-by-id` | Get product | — |
| POST | `/v1/product/:storeId/create` | Create product (≤2 images) | ✅ |
| PATCH | `/v1/product/:productId/store/:storeId/update` | Update product | ✅ |
| DELETE | `/v1/product/:productId/store/:storeId/delete` | Delete product + S3 images | ✅ |

### Theme builder
| Method | Path | Description | Auth |
| --- | --- | --- | --- |
| GET | `/v1/theme/:storeId` | Get theme config | ✅ |
| PUT | `/v1/theme/:storeId` | Upsert theme pages/sections | ✅ |
| POST | `/v1/theme/:storeId/asset` | Upload theme asset (logo) | ✅ |

---

## Authentication

- **Stateless JWT** (`jsonwebtoken`, HS-signed with `JWT_ACCESS_SECRET`, payload `{ merchantId }`).
- On register/login the token is returned in the JSON body **and** set as an httpOnly cookie (`secure` in prod, `sameSite: strict`, 1-day expiry).
- The frontend persists the token in a Zustand store (`localStorage`) and sends `Authorization: Bearer <token>`; the `authenticate` middleware reads the **header**.
- Passwords are bcrypt-hashed (10 rounds) via a Mongoose `pre("save")` hook.
- **Single principal type (Merchant)** — no roles, no customer accounts. Authorization is ownership scoping via `merchantId` on protected queries. Customers are anonymous visitors using the public storefront/product GET routes.

---

## Deployment

Configured for **Render.com** via `render.yaml` — two Node web services (`easely-api`, `easely-web`) built with pnpm. MongoDB and Redis are expected as external/managed services.

> No Docker/`docker-compose` is provided for the app itself; the only Docker reference is a local-Redis convenience command in `apps/api/BULLMQ_IMPLEMENTATION.md`.

---

## Known Gaps & Limitations

- **Analytics:** only `views` is tracked; `revenue` and `conversions` stay `0` (no checkout/orders).
- **Real-time updates:** job completion is detected by polling; WebSockets/SSE are not implemented.
- **AI products:** generated only at store-creation time; no standalone "regenerate products" endpoint.
- **Authorization:** store-delete and product mutate/delete routes authenticate but do not re-check `merchantId` ownership (potential IDOR — hardening recommended).
- **Worker scaling:** runs in-process with the API rather than as an independently scalable worker.
- **Not implemented:** email/notifications, rate limiting, Docker/containerization, Bull dashboard.
