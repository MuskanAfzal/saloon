-- Enable UUID generation
create extension if not exists "pgcrypto";

create table if not exists service_categories (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  slug text unique not null,
  description text,
  created_at timestamptz default now()
);

create table if not exists services (
  id uuid primary key default gen_random_uuid(),
  title text not null,
  slug text unique not null,
  category_id uuid references service_categories(id) on delete set null,
  short_description text,
  description text,
  price numeric not null default 0,
  sale_price numeric,
  duration_minutes int not null default 30,
  image_url text,
  gallery jsonb default '[]'::jsonb,
  benefits jsonb default '[]'::jsonb,
  faqs jsonb default '[]'::jsonb,
  is_featured boolean default false,
  is_active boolean default true,
  created_at timestamptz default now(),
  updated_at timestamptz default now()
);

create type appointment_status as enum (
  'pending',
  'confirmed',
  'completed',
  'cancelled',
  'rejected',
  'no_show'
);

create table if not exists appointments (
  id uuid primary key default gen_random_uuid(),
  service_id uuid references services(id) on delete set null,
  staff_id uuid,
  customer_name text not null,
  customer_phone text not null,
  customer_email text,
  appointment_date date not null,
  appointment_time time not null,
  status appointment_status default 'pending',
  notes text,
  admin_notes text,
  created_at timestamptz default now(),
  updated_at timestamptz default now()
);

create table if not exists staff (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  role text,
  bio text,
  photo_url text,
  specialties jsonb default '[]'::jsonb,
  working_days jsonb default '[]'::jsonb,
  working_hours jsonb default '{}'::jsonb,
  is_active boolean default true,
  created_at timestamptz default now()
);

create table if not exists staff_services (
  staff_id uuid references staff(id) on delete cascade,
  service_id uuid references services(id) on delete cascade,
  primary key (staff_id, service_id)
);

create type discount_type as enum ('percentage', 'fixed');

create table if not exists offers (
  id uuid primary key default gen_random_uuid(),
  title text not null,
  slug text unique not null,
  description text,
  discount_type discount_type not null default 'percentage',
  discount_value numeric not null default 0,
  service_id uuid references services(id) on delete set null,
  image_url text,
  starts_at timestamptz,
  ends_at timestamptz,
  show_on_homepage boolean default false,
  is_active boolean default true,
  created_at timestamptz default now()
);

create table if not exists coupons (
  id uuid primary key default gen_random_uuid(),
  code text unique not null,
  discount_type discount_type not null default 'percentage',
  discount_value numeric not null default 0,
  usage_limit int,
  used_count int default 0,
  starts_at timestamptz,
  ends_at timestamptz,
  is_active boolean default true,
  created_at timestamptz default now()
);

create table if not exists blog_categories (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  slug text unique not null
);

create type post_status as enum ('draft', 'published', 'scheduled');

create table if not exists blogs (
  id uuid primary key default gen_random_uuid(),
  title text not null,
  slug text unique not null,
  excerpt text,
  content text,
  featured_image text,
  category_id uuid references blog_categories(id) on delete set null,
  tags jsonb default '[]'::jsonb,
  seo_title text,
  seo_description text,
  status post_status default 'draft',
  publish_date timestamptz,
  created_at timestamptz default now(),
  updated_at timestamptz default now()
);

create table if not exists gallery (
  id uuid primary key default gen_random_uuid(),
  title text,
  category text,
  image_url text not null,
  sort_order int default 0,
  is_visible boolean default true,
  created_at timestamptz default now()
);

create table if not exists testimonials (
  id uuid primary key default gen_random_uuid(),
  customer_name text not null,
  customer_role text,
  quote text not null,
  rating int default 5,
  photo_url text,
  is_visible boolean default true,
  created_at timestamptz default now()
);

create table if not exists customers (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  phone text,
  email text,
  notes text,
  created_at timestamptz default now()
);

create table if not exists contact_messages (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  email text,
  phone text,
  message text not null,
  is_read boolean default false,
  created_at timestamptz default now()
);

create table if not exists newsletter_subscribers (
  id uuid primary key default gen_random_uuid(),
  email text unique not null,
  created_at timestamptz default now()
);

create table if not exists settings (
  key text primary key,
  value jsonb,
  updated_at timestamptz default now()
);

-- Helpful demo data
insert into service_categories (name, slug)
values ('Hair', 'hair'), ('Makeup', 'makeup'), ('Skincare', 'skincare')
on conflict (slug) do nothing;

insert into services (title, slug, short_description, description, price, sale_price, duration_minutes, image_url, is_featured, is_active)
values
('Luxury Hair Styling', 'luxury-hair-styling', 'Premium cut, blowdry and styling for special days.', 'A polished salon styling experience with consultation, wash, cut and finish.', 4500, 3999, 60, 'https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?q=80&w=1200', true, true),
('Bridal Makeup', 'bridal-makeup', 'Soft glam, luxury bridal makeup and long-wear finish.', 'Complete bridal glam with skin prep, makeup, lashes and final setting.', 35000, null, 150, 'https://images.unsplash.com/photo-1595476108010-b4d1f102b1b1?q=80&w=1200', true, true),
('Hydrating Facial', 'hydrating-facial', 'Relaxing facial for glow, hydration and skin freshness.', 'Deep cleanse, exfoliation, mask and hydration treatment.', 6000, 4999, 75, 'https://images.unsplash.com/photo-1570172619644-dfd03ed5d881?q=80&w=1200', true, true)
on conflict (slug) do nothing;

insert into offers (title, slug, description, discount_type, discount_value, image_url, show_on_homepage, is_active)
values ('Glow Up Package', 'glow-up-package', 'Facial + blowdry + manicure special package for this month.', 'percentage', 20, 'https://images.unsplash.com/photo-1516975080664-ed2fc6a32937?q=80&w=1200', true, true)
on conflict (slug) do nothing;

-- Public read policies can be added later after enabling RLS.
-- For production, enable RLS and write policies for public reads and admin-only writes.
