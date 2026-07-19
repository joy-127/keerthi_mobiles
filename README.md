# Keerthi Mobiles — Storefront

A premium single-owner storefront for Keerthi Mobiles (Batlagundu, Tamil Nadu), rebuilt with:

- **React 18** (Vite)
- **Tailwind CSS** for styling
- **Framer Motion** for scroll reveals, hover interactions, and the animated hero

## What changed from the original

- Converted from static HTML/CSS/JS + Firebase to a React + Tailwind + Framer Motion app.
- Removed the separate **admin dashboard** (`admin.html` and all `assets/js/admin/*` files) and the "Admin" footer link — this is now a single-owner storefront with no admin/customer account split.
- Product, service, offer, and review content is defined in one place: `src/data/store.js`. Edit that file to update prices, stock, or copy — no other file needs to change.
- Added real product/lifestyle photography (case, tempered glass, charger, earbuds, cable, repair bench, etc.) sourced from Pexels (free for commercial use).
- Kept the original brand identity: dark tech palette (cyan/blue/purple), Orbitron + Space Grotesk type, WhatsApp-first contact flow.

## Run it

```bash
npm install
npm run dev       # local dev server
npm run build     # production build -> dist/
```

## Editing content

Open `src/data/store.js`:

- `products` — name, category, price, offer price, stock, image
- `services` — repair services, pricing, turnaround time
- `offers` — promotional bundles
- `gallery` — store/workshop photos
- `reviews` — customer testimonials
- `contact` — address, phone, hours, Google Maps embed link
- `whatsapp` — WhatsApp number and default message templates

Swap any `img(...)` call for your own photography whenever you have real store/product shots — it just needs to be a public image URL.

## Structure

```
src/
  components/   Navbar, Hero, Stats, Products, Services, Offers, Gallery, Reviews, Contact, Footer, WhatsAppFloat
  data/         store.js — all site content in one place
  index.css     Tailwind entry + shared utility classes
  App.jsx       page composition
```
