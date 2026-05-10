# Luxury Salon Booking Website

A premium salon / beauty clinic website built with Next.js, Tailwind CSS, Supabase PostgreSQL, Supabase Storage, admin dashboard, appointment booking, services, offers, staff, gallery, testimonials, and a rich blog editor.

## Quick Start

```bash
npm install
cp .env.example .env.local
npm run dev
```

Then open:

```txt
http://localhost:3000
```

## Supabase Setup

1. Create a Supabase project.
2. Open Supabase SQL Editor.
3. Paste and run the SQL from:

```txt
supabase/schema.sql
```

4. Create a public storage bucket named:

```txt
salon-media
```

5. Add your Supabase keys to `.env.local`.

## Important Environment Variables

```env
NEXT_PUBLIC_SUPABASE_URL=
NEXT_PUBLIC_SUPABASE_ANON_KEY=
SUPABASE_SERVICE_ROLE_KEY=
NEXT_PUBLIC_SITE_URL=http://localhost:3000
```

## Admin Panel

Admin routes are under:

```txt
/admin
```

Main admin pages included:

- Dashboard
- Appointments
- Services
- Offers
- Blog
- Staff
- Gallery
- Settings

## Image Uploads

Images are uploaded to Supabase Storage using:

```txt
app/api/admin/upload/route.ts
```

Do not save uploads to `public/uploads` on production hosting such as Vercel.

## Notes

This is a professional starter build. You can expand it with payment integration, SMS/WhatsApp reminders, advanced calendar blocking, customer loyalty points, and staff salary/commission reports.
