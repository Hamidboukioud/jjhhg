# RAIL

RAIL is a minimal clothing storefront with a looping, draggable garment rail, a filterable catalog, product and search drawers, a local shopping bag, and PostgreSQL-backed demo orders.

## Run locally

1. Run `npm install`.
2. Start PostgreSQL and set `DATABASE_URL` in `.env`. The included Drizzle config targets the starter database at `127.0.0.1:5432/app_db`; use the same database for the app and Drizzle CLI or adjust the config for your environment.
3. Run `npx drizzle-kit push` to create the orders table.
4. Run `npm run dev`, then open `http://localhost:3000`.

Run `npm run build` for a production build. The storefront uses the provided Next.js App Router, TypeScript, and Drizzle/PostgreSQL stack rather than Vite.

The catalog and integer-cent prices are defined in `src/lib/catalog.ts`. Garment assets, including selectable colorways, are transparent WebPs in `public/images/garments`. The bag is stored in the browser; checkout validates the products and calculates prices again on the server before saving an order. Checkout is a demo: it does not charge customers, send email, or trigger fulfillment.
