# Sweet Shop — Frontend

Full UI for New Bardhaman Sweet Shop's web app — storefront, admin
dashboard, and delivery-agent app — built against **mocked data only**.
Started as Task 1's scope (`Task.md`), since grown with features added
directly on request that go beyond any of the original docs — each is
clearly marked below with why it exists and what it stands in for.
No backend, no database, no auth logic actually wired in here — see
"What's mocked" for exactly where the seams are.

Stack: Next.js 14 (App Router) + TypeScript + Tailwind CSS, following the
folder structure and library choices in `03_IMPLEMENTATION_PLAN.md`.

## Setup

```bash
npm install
npm run dev
```

Then visit `http://localhost:3000` for the storefront,
`http://localhost:3000/admin/login` for the admin panel, or
`http://localhost:3000/agent/login` for the delivery-agent app (any
username/password gets you into either — see "What's mocked"). The QR
scanner needs camera permission — works over `localhost` without HTTPS,
but needs a real TLS cert on any other host (browsers block camera
access on plain HTTP once it's not localhost).

> This was written in a sandbox with no network access, so `npm install`
> has not actually been run here — I couldn't verify the build compiles
> end to end. I did trace every `@/...` import against the file tree by
> hand to catch typos/missing files, but please run `npm run typecheck`
> (or just `npm run dev`) yourself as a first step and expect to fix a
> few small things.

## Pages

**Storefront:** Home (`/`), Products with category filter (`/products`),
Product detail (`/products/[id]`), Cart (`/cart`), Checkout
(`/checkout`), Order confirmation / live tracking
(`/order-confirmation/[orderId]`), order lookup (`/track`), order
history by phone (`/order-history`).

**Admin:** Login (`/admin/login`), Dashboard (`/admin/dashboard`),
Products (`/admin/products` — add/edit/delete), Orders
(`/admin/orders` — inline status updates + agent assignment), Delivery
Agents (`/admin/agents` — add agent accounts), Customers
(`/admin/customers` — aggregated from orders, search by name/phone).

**Delivery agent:** Login (`/agent/login`), Deliveries
(`/agent/deliveries` — assigned orders, navigate, QR handover).

## Component library

`components/ui/` — Button, Input, Textarea, Select, NumberInput,
Checkbox, RadioGroup, Badge (+ StockBadge/PaymentBadge/OrderStatusBadge),
Card, Modal/ConfirmModal, Toast system, Skeleton loaders, Table
(responsive — stacks to cards on mobile), Alert, Spinner, ScallopDivider.
`components/feedback/` — EmptyState, ErrorState (see note below).
`components/product/`, `components/cart/`, `components/checkout/`,
`components/dashboard/` — feature-specific components built on top of
the primitives above. `components/agent/` — QR generation (`OrderQrCode`,
`react-qr-code`) and camera scanning (`QrScanner`, `html5-qrcode`), used
by both the customer confirmation page and the agent app. All are typed
against `lib/types.ts`.

## Design

A distinct identity for the shop itself ("New Bardhaman Sweet Shop") rather than a
generic template: deep maroon + temple gold + turmeric-paper palette,
Fraunces (display) / Manrope (body) / IBM Plex Mono (prices, order IDs)
type pairing. Two recurring motifs grounded in the subject matter:

- A **scalloped divider** (`ScallopDivider`, `.scallop-top` in
  `globals.css`) marking the seam between a maroon "brand" band and a
  paper "content" band — like the paper doily under a tray of mithai.
- A **perforated "counter token" edge** (`.stub-edge-right`) on the
  order-confirmation card — like the paper chit handed over when sweets
  are weighed and boxed at the counter.

Product images are placeholder inline SVGs (`ProductArt.tsx`) — simple
geometric marks for ladoo/barfi/jalebi/namkeen/gift-box, not stock
photos, so there's nothing to license and nothing that breaks offline.
Swap `<ProductArt variant={...} />` for a real `<Image src={product.image}>`
once Task 2's upload flow exists.

## Product detail page (added on request)

`/products/[id]` — mocked, same as the rest of the storefront (home,
catalog, cart, checkout). Quantity selector, "you might also like" (same
category, up to 4). `ProductCard`'s image and name now link here — that
wiring was necessary, not optional, since the page would otherwise be
unreachable except by typing the URL directly.

## Order history + customer list (added on request)

Same line drawn as live order tracking: **customer-facing pages that
need real data to be useful get wired to the real backend; admin pages
stay mocked**, matching the rest of the admin panel until Task 4's full
integration pass.

- **`/order-history`** (customer-facing) — enter a phone number, see
  every order placed with it. Calls the real
  `GET /api/orders?phone=` (new `lib/api-client.ts#fetchOrdersByPhone`,
  reusing the same raw→`Order` mapper as order tracking) — a mocked-only
  version would just show the same static list regardless of what you
  typed, which defeats the point. Three distinct states, not collapsed
  into one: **couldn't reach the backend** (`ErrorState`, retry button)
  vs. **reached it, no orders for that number** (`EmptyState` — a normal
  result, not a failure) vs. **results** (list, each linking into
  `/order-confirmation/[orderId]` for full detail + QR).
- **`/admin/customers`** (admin-facing) — mocked, deriving a customer
  list from `MOCK_ORDERS` grouped by phone
  (`lib/mock-data.ts#getMockCustomers`, same aggregation logic as the
  backend's `GET /api/admin/customers` — see its README for why it's a
  JS reduce rather than a naive groupBy). Matches every other admin page
  in this package: local data, no live call, swapped out at integration
  time.

**Worth knowing:** a phone number is a much weaker credential than the
unguessable order IDs used everywhere else in this app. `/order-history`
works by design for anyone who knows a customer's number — see the
backend README's fuller explanation of that trade-off before treating
this as more private than it is.

## Live order tracking (added on request — the first real backend call)

Every other page in this package reads mock data. This one doesn't.
`/order-confirmation/[orderId]` now calls the real
`GET /api/orders/{id}` (`lib/api-client.ts`) and polls it every 20s
while the order is still active, so revisiting the link later — or
opening it on a different device — shows the *actual* current status,
not a stale snapshot of what checkout simulated. `/track` is a small
lookup page for a customer who doesn't have the link bookmarked; it just
navigates to the confirmation page with whatever order ID they enter.

**Why this needed more than just adding a `fetch` call:**

- **Shape mismatch.** The backend returns raw Prisma output — items
  nest a `product: {name, image, category}` object, there's no
  `productArtVariant` (that's a purely frontend rendering concept, see
  `components/product/ProductArt.tsx`), and the response includes scalar
  fields the frontend type doesn't need (`razorpayOrderId`, `paymentId`,
  the raw `assignedAgentId` FK). `lib/api-client.ts#mapApiOrder` bridges
  this — exactly the kind of adapter Task 4 (Integration) would
  otherwise have to write, done here for just this one endpoint.
- **CORS.** While this package and the backend run as two separate local
  servers (pre-integration), the browser blocks the cross-origin fetch
  unless the backend allows it. `GET /api/orders/{id}` now sends
  `Access-Control-Allow-Origin: *` (see the backend README for why
  that's safe specifically for this one already-unauthenticated,
  read-only route, and not applied anywhere else).
- **`NEXT_PUBLIC_API_BASE_URL`.** New env var (`.env.example`) pointing
  at the backend's URL for local dev. Empty by default, which resolves
  to same-origin — the correct value once the two packages are merged
  into one Next.js app.

**Graceful fallback, not a hard dependency on the backend running:** if
the fetch fails (backend not started, network error, or genuinely not
found), the page falls back to the mocked session-stored order from
`lib/order-store.ts` if it matches — so the checkout → confirmation flow
still works standalone for a pure frontend demo, same as before this
change. A visible banner (reusing `ErrorState`) makes it clear when
you're looking at that fallback rather than live data.

## Delivery Agent + QR handover (added on request, not in any doc)

A second, separate login (`/agent/login`) from a second, separate role —
deliberately not sharing anything with `/admin/login` (different mocked
"session," different layout, different nav). The real backend already
has this fully separated too (own JWT secret, own cookie) — see the
backend README.

**What's genuinely real here, not mocked:** QR generation and camera
scanning both work end-to-end with zero backend involved —
`OrderQrCode` renders a real, scannable QR (via `react-qr-code`)
encoding `{orderId, qrToken}`, and `QrScanner` (via `html5-qrcode`,
dynamically imported so it never touches the server render pass) can
actually decode it through a device camera. You can test the whole loop
in one browser: open an order's confirmation page or an agent's
delivery card, tap "Show test QR code," and scan your own screen with a
phone. A manual code-entry fallback covers devices without a working
camera.

**What's mocked:** the actual "mark as delivered" step. `QrScanner`
decodes the payload and hands it back to the page, which checks it
against the order's own `qrToken` in local mock state (mirroring the
real backend's `POST /api/orders/{id}/verify-qr` check) rather than
calling anything. Same for `/admin/orders`' "assign to agent" dropdown
and `/admin/agents`' "add agent" form — local `useState` mutations,
matching every other admin mutation in this package.

**Explicitly not built:** WhatsApp notifications — excluded on request;
push + the existing SMS-stub pattern are considered sufficient.

## What's mocked (read this before wiring up the backend)

- **`lib/mock-data.ts`** — the product catalog, sample orders, and
  dashboard stats every page renders. Task 4 replaces these imports with
  real fetches against `05_API_SPECIFICATION.md`. Product ids/names here
  intentionally match the seed data in the Task 3 database package.
- **`lib/cart-store.ts`** — a real, working client-side cart (Zustand +
  localStorage), not a mock — this is genuine frontend state, not a
  stand-in for an API.
- **`lib/order-store.ts`** — session-scoped storage that passes a
  just-placed order from `/checkout` to `/order-confirmation/[orderId]`
  as an initial value. As of the live order tracking feature, this is
  now only the *fallback* path (see that section above) — the
  confirmation page tries the real `GET /api/orders/{id}` first and
  only falls back here if that fails.
- **`/checkout`'s submit handler** — simulates a successful payment
  (`paymentStatus: "PAID"`) after a short delay so the confirmation flow
  can be reviewed. Task 2/4 replace this with a real Razorpay checkout +
  webhook, per the payment flow in the API spec.
- **`/admin/login`** — accepts any non-empty username/password and
  navigates straight to the dashboard. No session, no cookie, no check
  against `Admin.passwordHash`. `DashboardLayout`'s "Log out" link just
  points back to `/admin/login` for the same reason.
- **`/admin/products` and `/admin/orders`** — mutate local React state
  only (`useState`, seeded from `mock-data.ts`); nothing persists across
  a refresh. Each handler has a comment marking which API call it stands
  in for.
- **`components/feedback/ErrorState.tsx`** — now genuinely wired up in
  two places (order tracking's fallback banner, order history's failed-
  fetch state), both real failure branches around real `fetch` calls,
  not just styled and unused.
- **`/agent/login`** — same story as `/admin/login`: accepts anything,
  no real session.
- **`/agent/deliveries`' "Complete delivery"**, **`/admin/orders`'
  "assign to agent"**, and **`/admin/customers`** — all read/mutate
  local mock state instead of calling the real backend
  (`POST /api/orders/{id}/verify-qr`, `PATCH .../assign`,
  `GET /api/admin/customers`).

## Not in this package

No API routes, no Prisma/database access, no authentication middleware,
no Razorpay integration, no push notifications, no WhatsApp (excluded on
request). The two exceptions are order tracking and order history (see
above), which really do call the backend now. Everything else here
should need no changes when the rest lands — the mocked seams above are
exactly where they plug in.

This is the last planned round of new features for this package —
product detail, order history, and customer list close out the feature
list. What's left from here is Task 4: integration.
