# Pawsitive Training - Dog Training Business Website

A modern, responsive website for a fear-free dog training business featuring class management, scheduling, payments, blog, and an admin dashboard.

## Demo Credentials

- **Admin Panel:** `/admin/login`
- **Email:** `admin@pawsitive.com`
- **Password:** `admin123`

## Tech Stack

- Vite + React + TypeScript
- TailwindCSS v4
- React Router v6
- Framer Motion (animations)
- Embla Carousel
- React Hook Form + Zod (validation)
- Sonner (toast notifications)
- Radix UI primitives

## Setup

```bash
npm install
npm run dev
```

## Build

```bash
npm run build
```

## Pages

- **Home** - Landing page with hero, features, how it works, classes, testimonials carousel, pricing, FAQ, CTA
- **About** - Trainer bio, credentials, philosophy
- **Classes** - Filterable class catalog with detail pages
- **Success Stories** - Filterable transformation stories
- **Blog** - Article listing with full post view
- **Schedule** - Booking form with class selection
- **Payment** - Secure payment form
- **Admin Dashboard** - Stats, bookings management, payments, blog CRUD

## Data

All data is mocked in `src/lib/api.ts` with localStorage persistence and realistic seed records. Replace this file with real API calls when backend is ready.
