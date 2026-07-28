# 🎁 Gift Gallery

A **production-ready, scalable affiliate gift discovery platform** built with Next.js 15, TypeScript, Tailwind CSS, Prisma and PostgreSQL.

Gift Gallery helps users discover the perfect gift for any **recipient, occasion, interest and budget** — then redirects them to trusted merchants to complete the purchase. The platform **never sells products or processes payments directly**; revenue comes from affiliate commissions, display advertising, sponsored listings and featured merchants.

---

## ✨ Features

- **Premium, modern UI** inspired by Apple, Airbnb, Stripe, Notion and Vercel — rounded cards, soft shadows, glassmorphism and smooth Framer Motion animations.
- **Light / Dark / System themes** with persistence (`next-themes`).
- **Fully responsive** across mobile, tablet, laptop and desktop.
- **Interactive Gift Finder** — a multi-step quiz that recommends gifts using a weighted scoring engine.
- **Intelligent search** by name, category, occasion, recipient, brand, merchant, budget and interest.
- **Rich taxonomy** — categories, occasions, recipients, interests and merchants, each with dedicated, SEO-optimized pages.
- **Product cards & detail pages** with image galleries, features, specs, pros/cons, related products, breadcrumbs, FAQs and review placeholders.
- **Affiliate system** — every product carries an affiliate URL, tracking ID and commission. Clicks are recorded and users are redirected via `/go/[slug]`.
- **Complete blog** with categories, tags, authors, featured & related posts, pagination and search.
- **Wishlist** (client-side, ready to sync to accounts later).
- **Forms** for newsletter and contact with React Hook Form + Zod validation, loading, success and error states.
- **SEO-first**: SSR/SSG, dynamic metadata, Open Graph, Twitter cards, canonical URLs, JSON-LD (Organization, Website, Product, Article, Breadcrumb, FAQ), dynamic `sitemap.xml` and `robots.txt`.
- **Accessibility**: semantic HTML, ARIA labels, keyboard navigation, focus states, skip-to-content and strong color contrast.
- **Security**: Zod input validation, secure headers, rate limiting (in-memory, swappable for Redis) and an edge middleware.
- **Analytics-ready** for Google Analytics 4 and Microsoft Clarity.
- **Ad placeholders** (leaderboard, banner, rectangle, sidebar, in-content) that never harm UX.
- **Robust error handling**: 404, error boundaries, loading UI, skeletons and empty states.

---

## 🧱 Tech Stack

| Layer         | Technology                                              |
| ------------- | ------------------------------------------------------- |
| Framework     | Next.js 15 (App Router), React 19                       |
| Language      | TypeScript                                              |
| Styling       | Tailwind CSS, shadcn/ui-style primitives (Radix UI)     |
| Animation     | Framer Motion                                           |
| Data          | Prisma ORM + PostgreSQL (with a seed-data fallback)     |
| Forms         | React Hook Form + Zod                                   |
| Data fetching | TanStack Query (client), Server Components (server)     |
| Images        | next/image + Cloudinary-ready                           |
| Deployment    | Vercel                                                  |

---

## 📁 Folder Structure

```
gift-gallery/
├── prisma/
│   ├── schema.prisma          # Full database schema
│   └── seed.ts                # Seeds PostgreSQL from the seed data
├── src/
│   ├── app/                   # App Router: pages, layouts, API routes
│   │   ├── api/               # Route handlers (search, newsletter, contact, gift-finder)
│   │   ├── go/[slug]/         # Affiliate redirect + click tracking
│   │   ├── (pages…)           # home, gift-finder, categories, occasions, recipients,
│   │   │                      # products, merchants, blog, wishlist, legal, about, contact
│   │   ├── sitemap.ts, robots.ts, manifest.ts, opengraph-image.tsx, icon.svg
│   │   ├── layout.tsx, page.tsx, not-found.tsx, error.tsx, loading.tsx
│   │   └── globals.css
│   ├── components/            # Reusable, modular components
│   │   ├── ui/                # shadcn-style primitives (button, card, dialog…)
│   │   ├── layout/            # navbar, footer
│   │   ├── products/          # product card, grid, gallery, browser, actions
│   │   ├── home/, blog/, merchants/, gift-finder/, search/, forms/, legal/, shared/
│   │   ├── providers/         # theme + query providers
│   │   └── analytics.tsx, theme-toggle.tsx
│   ├── constants/             # Site config, navigation, budgets, FAQs
│   ├── data/                  # Seed data (categories, products, blog, …)
│   ├── hooks/                 # useWishlist, useLocalStorage, useDebounce
│   ├── lib/                   # utils, prisma, env, seo, structured-data, validations, rate-limit
│   ├── services/              # Data-access layer (repository pattern)
│   ├── types/                 # Domain types (single source of truth)
│   └── middleware.ts
├── .env.example
├── next.config.mjs
├── tailwind.config.ts
└── tsconfig.json
```

---

## 🏛️ Architecture Overview

Gift Gallery follows **clean architecture** and **SOLID/DRY** principles with clear separation of concerns:

- **Presentation** (`components/`, `app/`) — mostly **Server Components**; Client Components only where interactivity is required (forms, wishlist, gift finder, search, theme toggle).
- **Services** (`services/`) — a **repository/data-access layer** exposing async functions (`queryProducts`, `recommendGifts`, `queryPosts`, …). The UI depends on this layer, never on the data source directly.
- **Data source** — pluggable via the `DATA_SOURCE` env var:
  - `seed` (default): typed in-memory data in `src/data`. The site builds and runs **without a database**, ideal for local dev and previews.
  - `prisma`: PostgreSQL via Prisma. The `Product`, `Category`, `Blog…`, `Click`, `NewsletterSubscriber` (and more) models mirror the seed types exactly.
- **Domain types** (`types/`) keep everything decoupled and serializable, so you can later swap in a **headless CMS (e.g. Sanity)** for blog/product content with minimal changes.

This means the content layer is fully **decoupled from presentation** and the app is ready to scale to thousands of products and merchants.

---

## 🚀 Getting Started

### Prerequisites

- Node.js 18.18+ (Node 22 recommended)
- npm (or pnpm/yarn)
- PostgreSQL 14+ (only required for the `prisma` data source)

### Installation

```bash
# 1. Install dependencies
npm install

# 2. Configure environment
cp .env.example .env
#   Edit .env as needed (see below)

# 3. Generate the Prisma client
npm run prisma:generate

# 4. Start the dev server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000). The app runs with the **seed data source** out of the box — no database required.

---

## 🔐 Environment Variables

See [`.env.example`](./.env.example) for the full list.

| Variable                            | Required | Description                                              |
| ----------------------------------- | -------- | ------------------------------------------------------- |
| `NEXT_PUBLIC_SITE_URL`              | ✅       | Public site URL (canonical, sitemap, OG).               |
| `DATA_SOURCE`                       | ➖       | `seed` (default) or `prisma`.                           |
| `DATABASE_URL`                      | ➖\*     | PostgreSQL connection string. \*Required for `prisma`.  |
| `NEXT_PUBLIC_CLOUDINARY_CLOUD_NAME` | ➖       | Cloudinary cloud name for image hosting.                |
| `NEXT_PUBLIC_GA_MEASUREMENT_ID`     | ➖       | Google Analytics 4 measurement ID.                      |
| `NEXT_PUBLIC_CLARITY_PROJECT_ID`    | ➖       | Microsoft Clarity project ID.                           |
| `NEXT_PUBLIC_AFFILIATE_TAG`         | ➖       | Global fallback affiliate tracking tag.                 |

Environment variables are validated at runtime with Zod (`src/lib/env.ts`) and fall back to safe defaults.

---

## 🗄️ Database Setup (PostgreSQL + Prisma)

To use a real database instead of seed data:

```bash
# 1. Set DATA_SOURCE="prisma" and DATABASE_URL in .env

# 2. Create the schema (dev) or deploy migrations (prod)
npm run prisma:migrate            # development
# npx prisma migrate deploy       # production

# 3. Seed the database from the bundled seed data
npm run db:seed

# 4. (Optional) Inspect data
npm run prisma:studio
```

The Prisma schema (`prisma/schema.prisma`) models: Users, Products, Categories, Occasions, Recipients, Interests, Merchants, Reviews, Blog Posts/Authors/Categories/Tags, Newsletter Subscribers, Contact Messages, Wishlists, Wishlist Items and Clicks — with full relationships and indexes.

---

## 📜 Scripts

| Script                    | Description                              |
| ------------------------- | ---------------------------------------- |
| `npm run dev`             | Start the dev server                     |
| `npm run build`           | Generate Prisma client + production build|
| `npm run start`           | Start the production server              |
| `npm run lint`            | Run ESLint                               |
| `npm run typecheck`       | Type-check with `tsc`                    |
| `npm run prisma:generate` | Generate the Prisma client               |
| `npm run prisma:migrate`  | Run a dev migration                      |
| `npm run db:seed`         | Seed the database                        |
| `npm run prisma:studio`   | Open Prisma Studio                       |
| `npm run format`          | Format with Prettier                     |

---

## 🤝 Affiliate & Click Tracking

- Product CTAs link to `/go/[slug]` (marked `rel="nofollow sponsored noopener"`).
- The `/go/[slug]` route handler records a `Click` (fire-and-forget) and **302-redirects** to the merchant's affiliate URL with the tracking tag appended.
- Payments and fulfilment are **always** handled by the merchant.

---

## 🚢 Deployment (Vercel)

1. Push the repository to GitHub.
2. Import the project into **Vercel**.
3. Add the environment variables from `.env.example`.
4. (Optional) Provision **Vercel Postgres** / any PostgreSQL, set `DATABASE_URL` and `DATA_SOURCE="prisma"`, then run `prisma migrate deploy` + `db:seed`.
5. Deploy. The `build` script runs `prisma generate` automatically.

Security headers, image optimization and caching are pre-configured in `next.config.mjs`.

---

## 🗺️ Future Roadmap

The architecture is intentionally extensible. Planned/possible features:

- 🤖 AI gift recommendations & chat assistant
- 💷 Price comparison across merchants
- 🧑‍💼 Merchant & admin dashboards
- 👤 User accounts, saved collections & synced wishlists
- 📅 Gift reminder calendar & holiday countdown
- ✉️ Email automation & push notifications
- 🌍 Multi-language support & currency conversion
- 📱 Mobile app
- 📰 Headless CMS integration (Sanity)

---

## 📄 License

This project is provided as a starter template. Adapt it freely for your own affiliate gift platform.
"# Gift-Gallery" 
