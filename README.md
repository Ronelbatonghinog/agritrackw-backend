# AgriTrack

AgriTrack is a Next.js App Router application for a farm management workspace and a customer-facing local produce storefront.

## Development

```bash
npm install
npm run dev:all
```

`npm run dev:all` starts Next.js and the JSON Server used by the read-only API sample on the admin Crops page. To run only Next.js, use `npm run dev`; the API sample will show an explicit connection message until JSON Server is started with `npm run mock`.

Useful checks:

```bash
npm run lint
npm run build
npm start
```

## Routes

- `/` — public, customer-focused homepage with produce preview from the shared mock store.
- `/login` — customer sign-in.
- `/dashboard/*` — customer workspace, accessible only to a `USER` session.
- `/admin/login` — separate administrator sign-in, linked discreetly in the public homepage footer.
- `/admin/*` — administrator workspace, accessible only to an `ADMIN` session.
- `/unauthorized` — shown when a signed-in role enters the other workspace.

For the mock sign-in, enter any username with at least 3 characters and a password with at least 8 characters. The password is not stored. Session identity is kept in the current browser tab and the role cookie is used by middleware for route checks.

## Shared mock data

`src/store/agritrack-store.ts` is the shared Zustand demo store for farmers, crops, harvests, supply/produce inventory, users, customer orders, and cart state. Recording a harvest validates the date and positive yield, marks the crop harvested, creates a linked produce inventory item, and makes that item available to the public homepage and customer shop. Demo checkout validates stock, creates a processing order, and deducts purchased quantities from shared inventory.

The admin Crops page also reads and displays a separate, read-only JSON Server snapshot from `db.json` to demonstrate mock API integration. This snapshot is intentionally labeled and is not the active Zustand management register.

The interactive workspaces use the in-memory Zustand demo store. The separate `/api/v1` endpoints below persist their own data to a local JSON file; they do not currently back the interactive screens. This is mock authentication, not production access control. Passwords are never stored; profile password changes and real payment/delivery are not available in this preview. Do not enter real credentials.

## Working backend

The Next.js application includes a persistent JSON-backed API. Server data is stored at `data/agritrack.json`; mutations use atomic file replacement and are serialized within the running Next.js process.
The API is an unauthenticated local demo endpoint; do not expose it with real or sensitive data.

```bash
npm run dev
```

API endpoints use the `/api/v1` prefix:

- `GET /api/v1/state`
- `GET|POST /api/v1/farmers`
- `GET|PATCH|DELETE /api/v1/farmers/:id`
- `GET|POST /api/v1/crops`
- `GET|PATCH|DELETE /api/v1/crops/:id`
- `GET|POST /api/v1/inventory`
- `GET|PATCH|DELETE /api/v1/inventory/:id`
- `GET|POST /api/v1/harvests`
- `GET|POST /api/v1/orders`
- `PATCH /api/v1/users/:id`

Session endpoints:

- `POST|GET /api/auth/session`
- `POST /api/auth/logout`

`GET /api/auth/session` reports whether the current browser has a demo role cookie. The cookie is HTTP-only but not signed, and sign-in accepts any valid demo username/password. This is not production identity management.

The self-hosted Gloock display font is by The Gloock Project Authors and is licensed under the SIL Open Font License 1.1; see [`assets/fonts/OFL.txt`](./assets/fonts/OFL.txt).

## Photography

The field and produce backgrounds in `public/images/` are sourced from Unsplash and used under the [Unsplash License](https://unsplash.com/license):

- Field: [photo-1500382017468-9049fed747ef](https://images.unsplash.com/photo-1500382017468-9049fed747ef)
- Produce: [photo-1540420773420-3366772f4999](https://images.unsplash.com/photo-1540420773420-3366772f4999)
