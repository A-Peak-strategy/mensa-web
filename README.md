# Mensa — Next.js Website

Elegant, luxury, Gen Z–friendly Next.js frontend for **Mensa Eatery**. Keeps the original site structure and API links (`https://mensa-api.onrender.com`).

## Stack

- **Next.js 14** (App Router)
- **TypeScript**
- **Tailwind CSS**
- **Firebase** (auth, same project as original)
- **Framer Motion** (animations)
- **React Hot Toast**

## Setup

```bash
cd mensa-website-next
pnpm install
pnpm dev
```

Open [http://localhost:3000](http://localhost:3000).

## Build

```bash
pnpm build
pnpm start
```

## Structure

- **`/`** — Home (Hero, About, Why Us, Stats, Menu, Events, Chefs, Book a Quote, Gallery, Contact)
- **`/login`** — Login / Sign up / Forgot password (Firebase)
- **`/profile`** — User profile & orders (requires auth)
- **`/product/[id]`** — Product detail, add to cart, related items

## API (unchanged)

- `GET /api/category` — Menu categories
- `GET /api/foods` — All foods
- `GET /api/foods/getByCategoryId/:id` — Foods by category
- `GET /api/foods/:id` — Single food
- `POST /api/orders/create` — Create order
- `GET /api/orders/getByUserId/:userId` — Orders by user

## Design

- Dark, luxury palette (black, charcoal, gold accents)
- **Cormorant Garamond** (headings) + **DM Sans** (body)
- Subtle motion, rounded corners, clear hierarchy

## Assets

Images live in `public/img/` (copied from `mensa-website-main/assets/img/`).
