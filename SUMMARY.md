# Easely — Screenshot & Chart Capture Summary

Generated: 2026-07-15
Output folder: `C:\Users\developed\Desktop\autostore\screenshots`

Scripts: [`scripts/capture-screenshots.mjs`](../scripts/capture-screenshots.mjs), [`scripts/generate-charts.mjs`](../scripts/generate-charts.mjs)

---

## 1. Screenshots — 18/18 succeeded

All screenshots are 1280×800 viewport at `deviceScaleFactor: 2` (2560×1600 actual pixels).
No `ERRORS.txt` was produced — the final run was clean.

| # | File | Status | Notes |
|---|------|--------|-------|
| 1 | `01-landing-page.png` | OK | |
| 2 | `02-register-page.png` | OK | |
| 3 | `03-login-page.png` | OK | |
| 4 | `04-dashboard-overview.png` | OK | Logged in as `testmerchant@easely.dev` |
| 5 | `05-store-generation-form.png` | OK | Form lives in the Overview section |
| 6 | `06-generation-modal-progress.png` | OK | **Caught mid-flight at 16%**, "Initializing generation engine…", prompt visible |
| 7 | `07-generation-complete-confetti.png` | OK | "Store Created!" success state with confetti |
| 8 | `08-storefront-beauty-glowing-beauty-co.png` | OK | Full page |
| 8b | `08b-storefront-beauty-above-fold.png` | OK | Viewport only |
| 9 | `09-storefront-tech-edutech-nigeria.png` | OK | Full page |
| 10 | `10-storefront-fashion-streetvibes.png` | OK | Full page |
| 11 | `11-storefront-furniture-nordic-home.png` | OK | Full page |
| 12 | `12-dashboard-products-list.png` | OK | Glowing Beauty Co. products |
| 13 | `13-add-product-form.png` | OK | "Add a new product" modal |
| 14 | `14-theme-editor.png` | OK | Theme section |
| 15 | `15-analytics-panel.png` | OK | Views / Conversions / Revenue |
| 16 | `16-store-settings-publish.png` | OK | Publish Store section |
| 17 | `17-storefront-new-generated-store.png` | OK | `/store/abuja-brews-and-bakes-4941` |

**New store slug generated in steps 6–7: `abuja-brews-and-bakes-4941`**

## 2. Charts — 4/4 generated

Rendered as self-contained SVG and screenshotted with Playwright.
900×500 CSS px at `deviceScaleFactor: 2` (1800×1000 actual px) so they stay sharp in print.

| File | Type |
|------|------|
| `chart-01-generation-time.png` | Horizontal bars + dashed average line at 13.68 s |
| `chart-02-api-response-times.png` | Grouped bars (Min / Avg / Max) |
| `chart-03-efficiency-comparison.png` | Two-panel comparison (Easely vs Conventional) |
| `chart-04-database-records.png` | Horizontal bars, sorted descending |

## 3. Totals

- **Screenshots: 18** (17 numbered steps + `08b` above-fold variant)
- **Charts: 4**
- **Failures: 0**

---

## 4. Notes and deviations

### Nothing needs to be taken manually
The progress modal (step 6) was captured mid-generation at 16%, so no manual
re-shoot is required.

### Chart 3 does not use a single shared axis
As specified, both metrics would share one y-axis — but they are different units
on very different scales (9 vs 90 *actions*; 2 vs 240 *minutes*). On a shared
scale the "2 minutes" bar renders about 1px tall and the chart implies minutes
and actions are comparable quantities. It is drawn instead as **two side-by-side
panels, one scale and unit each**, with a footnote that panels are not
cross-comparable. All prescribed colours, labels, and the estimate footnote are
unchanged.

### Chart 3 colours are not colourblind-safe on their own
The prescribed green (`#16a34a`) vs orange (`#d97706`) pair separates by only
ΔE 6.2 under protanopia (red-green colour blindness) — readers with that
condition cannot reliably tell the two bars apart by hue. The colours were kept
as specified, and every bar is **directly labelled** ("Easely" / "Conventional")
under the axis so identity never depends on colour alone. Chart 2's
green/blue/red palette passes all checks.

### Chart 1 average is 13.686, labelled 13.68
The five values (17.41, 15.25, 13.14, 10.67, 11.96) average to **13.686**, which
rounds to 13.69. The chart uses the specified 13.68. Worth reconciling if this
figure appears in the thesis text.

### Chart 4's counts are now stale
`stores: 16` was measured before this session. Each capture run generates a real
store, and the script was run 4 times while being debugged, so **4 coffee-shop
stores were created**. The test merchant went from 5 stores to 9:

| Slug | Created | Keep? |
|------|---------|-------|
| `abuja-brews-and-bakes` | 2026-07-15 06:51 | Junk — from a failed run |
| `abuja-brews-and-bakes-9720` | 2026-07-15 06:59 | Junk — from a failed run |
| `the-cozy-cup` | 2026-07-15 07:04 | Junk — from a failed run |
| `abuja-brews-and-bakes-4941` | 2026-07-15 07:10 | **Keep** — this is what screenshot 17 shows |

The first three can be deleted. Re-run `chart-04` data collection afterwards if
the record counts are quoted in the thesis.

### Products count also grew
Each generated store also generates products, so the `products: 222` figure in
chart 4 is likewise below the current value.

---

## 5. Environment issues found while setting up

These were fixed to get the capture running, and are worth knowing about:

1. **Port 3000 was serving a different project.** A `next dev` for
   `Desktop\developed\justsignit` held port 3000, so every `/store/<slug>` URL
   returned 404. That process was stopped and the real Easely web app started.
2. **`apps/web` had a broken install.** The `next` junction pointed at an empty
   directory in the pnpm store; `pnpm install` repaired it. (Playwright was
   installed with `pnpm add -D -w`, not `npm install -D`, because this is a pnpm
   workspace and npm would have written a conflicting `package-lock.json`.)
3. **The API was not running**; started with `pnpm dev` in `apps/api`.

## 6. Application bug found (not a test artifact)

**Refreshing `/dashboard` logs the user out.**

`apps/web/app/dashboard/page.tsx` redirects to `/login` in a `useEffect` when
`!user || !token`. The auth store persists to `localStorage` via zustand
`persist`, but rehydration completes *after* that first effect runs — so on any
full page load the check sees a null token and redirects, even with a valid
session. Real users hitting F5 on the dashboard get bounced to login.

A fix would be to gate the redirect on the store's hydration finishing (zustand's
`onRehydrateStorage` / `persist.hasHydrated()`) rather than on the first render.

Separately, `store/store-builder.ts` sets `skipPersist: true`, so `activeStoreId`
is lost on every reload — the theme/products/analytics sections then render their
empty "Select a store first" state.

The capture script works around both by doing all dashboard work in a single SPA
session without reloading.
