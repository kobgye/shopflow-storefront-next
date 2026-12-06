# ShopFlow Storefront — Next.js

Customer-facing storefront for ShopFlow, built with **Next.js (App Router), React,
TypeScript and Tailwind CSS**. Server Components + ISR render the catalog; the cart is a
small client-side context persisted to localStorage.

## Features

- **Home** — hero, category tiles with live counts, featured products (ISR, revalidate 60s)
- **Catalog** — `/products` with category filters and search via search params (server-rendered)
- **Product pages** — `/products/[id]` statically generated with per-product metadata / Open Graph and related items
- **Cart** — add / change quantity / clear, free-shipping progress, order summary; cart math is unit-tested (Vitest)
- **SEO** — metadata templates, generated `sitemap.xml` and `robots.txt`
- **Data layer** — fetches products from a ShopFlow API (`.NET` or `Node`) when
  `NEXT_PUBLIC_API_URL` is set, with a built-in demo catalog as fallback, so it always builds and demos standalone
- **Docker** — multi-stage build using Next.js standalone output

## Quick start

```bash
npm install
npm run dev        # http://localhost:3000
npm run build      # production build (SSG + ISR)
npm test           # vitest — cart utilities
docker build -t shopflow-storefront .
docker run -p 3000:3000 shopflow-storefront
```

To connect a real backend, copy `.env.example` to `.env.local` and set
`NEXT_PUBLIC_API_URL` to your running `shopflow-api-dotnet` or `shopflow-api-node`.

## Part of ShopFlow

| Repo | What it is |
|---|---|
| shopflow-database | PostgreSQL schema, seed data, queries |
| shopflow-api-dotnet | ASP.NET Core 8 API |
| shopflow-api-node | NestJS API (same contract) |
| shopflow-dashboard-react | React admin dashboard |
| **shopflow-storefront-next** | **This storefront** |
| shopflow-devops-docker | One-command Docker Compose stack |

## License
MIT
