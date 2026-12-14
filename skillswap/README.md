# SkillSwap – Learn Together, Grow Together

A peer-to-peer student learning marketplace built with React, Vite, Tailwind CSS, React Router, and LocalStorage persistence.

> *"Everyone knows something. Everyone wants to learn something. SkillSwap connects them."*

## Features

- **No-Login Demo Switcher**: Instant switching between 4 preloaded student accounts (`Aarav`, `Ananya`, `Rohan`, `Priya`), each starting with 10 credits.
- **Skill Marketplace**: 15 preloaded skill offers across 10 categories with search, category & level filters, sorting, and live availability.
- **7-Day Booking Engine**: Validates credit balance, slot occupancy, past timestamps, 3-booking active cap, own-offer guard, and overlapping session conflicts.
- **Immutable Credit Ledger**: Every booking, cancellation refund (100% >= 2h, 50% rounded down < 2h), and mentor earning is recorded in a transparent ledger where `Balance = 10 + Sum(Transactions)`.
- **Mentor Dashboard**: Create, edit, and delete offers (locked when active bookings exist) and mark sessions completed to earn credits.
- **Reviews & Ratings**: Submit 1–5 star ratings and written reviews after completed sessions.
- **Reset Demo Data**: One-click reset in Settings or the Landing footer.

## Local Development

```bash
npm install
npm run dev
```

## Production Build

```bash
npm run build
npm run preview
```

## Deployment (Vercel / Netlify)

Both `vercel.json` and `netlify.toml` are preconfigured with SPA fallback rewrites.

- **Vercel**: Run `npx vercel` or import the repository with build command `npm run build` and output directory `dist`.
- **Netlify**: Connect the repository with build command `npm run build` and publish directory `dist`.
