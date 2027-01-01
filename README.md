# HOPE Leather — Shop, Cart & Admin Dashboard (Portfolio)

A leather-goods shop front built with **React, Vite, TypeScript and Tailwind CSS**. This is a portfolio / concept showcase ("Concept / Portfolio Showcase" in the footer).

## Features
- Product catalogue with prices in Ethiopian Birr (ETB) and full specs (size cm/inch, interior pockets, closure/strap, leather)
- **Cart**: add to cart, quantity +/−, remove items, cart saved in `localStorage`
- **Order / checkout**: name, phone/email, city, payment (Telebirr / bank transfer), order saved in `localStorage` and sent by email to the shop
- **Admin Dashboard** (`/admin`): total orders, revenue (ETB), customers, items sold, sales-by-product chart, products table, orders table with status (New / Processing / Completed / Cancelled). Clearly-labelled demo data can be toggled off; real orders from the same browser appear automatically.

## Run locally
```bash
pnpm install
pnpm dev:static   # http://localhost:3000
pnpm build:static # static build in dist/public
```

Built by **Talegeta Asfaw** — portfolio project.
