# SoundHub MVP

SoundHub is a production-ready marketplace MVP for discovering, booking, and networking around music studios in São Paulo (Zona Norte), built for global scalability.

## Stack

- **Frontend:** Next.js 14 (App Router), React, TypeScript, TailwindCSS
- **Backend:** Supabase (PostgreSQL, Auth, Storage, Realtime)
- **Maps:** Mapbox GL
- **Payments:** Stripe Payment Intents + webhook confirmation
- **Deployment:** Vercel-ready

## Project structure

```bash
src/
  app/
    api/
      bookings/confirm/route.ts
      stripe/create-payment-intent/route.ts
      stripe/webhook/route.ts
    booking/[studioId]/page.tsx
    dashboard/page.tsx
    login/page.tsx
    map/page.tsx
    owner/studios/new/page.tsx
    owner/studios/[id]/edit/page.tsx
    signup/page.tsx
    studios/[id]/page.tsx
    studios/page.tsx
  components/
    auth/
    booking/
    dashboard/
    layout/
    map/
    studios/
    ui/
  hooks/
  lib/
    auth/
    services/
    supabase/
    validators/
supabase/
  migrations/
  seed/
```

## Setup

1. Copy environment values:
   ```bash
   cp .env.example .env.local
   ```
2. Fill all keys for Supabase, Stripe, and Mapbox.
3. Run migration and seed:
   - Apply `supabase/migrations/20260216170000_soundhub_schema.sql`
   - Apply `supabase/seed/seed.sql`
4. Install dependencies and run app:
   ```bash
   npm install
   npm run dev
   ```

## Auth flow

- `signup` creates Supabase auth user + inserts row in `public.users`.
- profile photos upload to `profile-photos` storage bucket.
- protected routes enforced by middleware and server guards.
- role-based route guard for studio owner pages.

## Booking + Stripe flow

1. User opens studio page and starts booking.
2. Booking route calls `/api/stripe/create-payment-intent`.
3. API validates payload, creates pending booking + Stripe payment intent.
4. Stripe webhook `/api/stripe/webhook` confirms booking status on successful payment.

## Scalability notes

- normalized schema with FK constraints + RLS policies.
- extensible role model for future subscription plans and white-label.
- API modularity supports mobile clients (Flutter) and SaaS admin panel.
- map-based search can evolve to geospatial indexing / clustering.

## Deployment on Vercel

- `vercel.json` included.
- Add env vars in Vercel dashboard.
- Configure Stripe webhook endpoint to `/api/stripe/webhook`.

