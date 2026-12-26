# Easely

Describe a shop in plain English and get a working storefront. Easely turns one prompt into a store with a name, theme, layout, copy and starter products, then gives the merchant a dashboard to edit and publish it.

> Example prompt: "Create a premium skincare store for women in Lagos with a soft pink and charcoal palette, elegant tone, and curated hero copy."

![Easely home page](docs/easely-homepage.png)

## What you can do

- **Generate a store from a prompt.** A progress window tracks the job while the store is built in the background.
- **Rearrange the page.** Drag sections such as the hero, product grid, testimonials, FAQ and newsletter into the order you want.
- **Pick a template.** Five ready-made looks (fashion, beauty, tech, grocery, furniture) plus a custom template builder.
- **Edit theme and content.** Change colours, fonts, hero text and page copy.
- **Manage products.** Add, edit and delete products with image upload and a currency picker.
- **Publish or unpublish.** Each live store gets its own link at `/store/your-shop`.
- **See the numbers.** Views, conversions and revenue panel for each store.

## Tech stack

| Part | Tools |
| --- | --- |
| Frontend | Next.js 16, React 19, TypeScript, Tailwind CSS 4, TanStack Query, Zustand, Framer Motion |
| Backend | Node.js, Express, MongoDB (Mongoose), JWT |
| Background jobs | BullMQ and Redis |
| AI | Groq |
| Images | AWS S3 and CloudFront, Sharp, Unsplash |

## How a store gets built

1. The dashboard sends the prompt to the API.
2. The API saves a job and adds it to a BullMQ queue, so the request doesn't wait on the AI.
3. A worker asks Groq for the store blueprint and products, then saves them to MongoDB as a draft.
4. The merchant opens the draft, edits it and publishes it.

There is a diagram in [docs/architecture-diagram.md](docs/architecture-diagram.md).

## Project structure

```
apps/web               Next.js dashboard and public storefronts
apps/api               Express API and the store generation worker
packages/shared-types  TypeScript types used by both apps
```

## Run it locally

You need Node.js 20.9+, pnpm, MongoDB and Redis, plus Groq and AWS keys.

```bash
git clone https://github.com/developedbyjay/easely.git
cd easely
pnpm install
```

Create `apps/api/.env`:

```env
PORT=8080
NODE_ENV=development
CORS_ORIGIN=http://localhost:3000
MONGO_URI=
REDIS_URL=
REDIS_HOST=localhost
REDIS_PORT=6379
REDIS_PASSWORD=
JWT_ACCESS_SECRET=
JWT_EXPIRES_IN=
GROQ_API_KEY=
UNSPLASH_ACCESS_KEY=
UNSPLASH_API_URL=
AWS_REGION=
AWS_S3_BUCKET_NAME=
AWS_ACCESS_KEY_ID=
AWS_SECRET_ACCESS_KEY=
AWS_CLOUDFRONT_URL=
AWS_CLOUDFRONT_DISTRIBUTION_ID=
AWS_CLOUDFRONT_KEY_PAIR_ID=
AWS_CLOUDFRONT_PRIVATE_KEY=
```

Create `apps/web/.env.local`:

```env
NEXT_PUBLIC_API_URL=http://localhost:8080
```

Start both apps:

```bash
pnpm dev
```

The dashboard opens at `http://localhost:3000`.

## Author

Okegbemi Joshua · [GitHub](https://github.com/developedbyjay) · [LinkedIn](https://www.linkedin.com/in/okegbemi-joshua-8225a221a/)
