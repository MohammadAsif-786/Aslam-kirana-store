-- =========================================================
-- Aslam Kirana Store - Supabase PostgreSQL Schema
-- Paste and Run this entire script in Supabase -> SQL Editor
-- =========================================================

-- 1. Store settings, categories, gudams, and gudam->item map
create table if not exists public.store_settings (
  id integer primary key default 1,
  name_hi text not null default 'अस्लम',
  sub_hi text not null default 'किराना स्टोर',
  phone text not null default '919999999999',
  hours text not null default 'रोज़ सुबह 7:00 बजे से रात 10:00 बजे तक खुला।',
  address text not null default 'मेन मार्केट, गांधी चौक के पास • सीधे दुकान से सामान लें।',
  admin_pin text not null default '1234',
  categories jsonb not null default '["Atta","Dal","Masale","Oil","Snacks"]'::jsonb,
  rooms jsonb not null default '["Gudam 1 (Main)","Gudam 2 (Upstairs)","Dukaan Counter","Store Room"]'::jsonb,
  gudam_items jsonb not null default '{}'::jsonb,
  updated_at timestamptz not null default now()
);

-- 2. Products catalog table
create table if not exists public.products (
  id text primary key,
  name text not null,
  unit text not null default '1kg',
  category text not null default 'Atta',
  pack text not null default 'atta',
  mrp numeric not null default 0,
  retail_price numeric not null default 0,
  wholesale_price numeric not null default 0,
  keywords text not null default '',
  img_url text,
  sort_order integer not null default 0,
  created_at timestamptz not null default now()
);

-- 3. Optional Self Parcha log history
create table if not exists public.parcha_history (
  id uuid primary key default gen_random_uuid(),
  items jsonb not null,
  total_amount numeric not null default 0,
  note text,
  created_at timestamptz not null default now()
);

-- Enable Row Level Security (RLS)
alter table public.store_settings enable row level security;
alter table public.products enable row level security;
alter table public.parcha_history enable row level security;

-- Policies for public storefront + admin app
drop policy if exists "Allow public read store_settings" on public.store_settings;
create policy "Allow public read store_settings"
  on public.store_settings for select using (true);

drop policy if exists "Allow upsert store_settings" on public.store_settings;
create policy "Allow upsert store_settings"
  on public.store_settings for all using (true) with check (true);

drop policy if exists "Allow public read products" on public.products;
create policy "Allow public read products"
  on public.products for select using (true);

drop policy if exists "Allow manage products" on public.products;
create policy "Allow manage products"
  on public.products for all using (true) with check (true);

drop policy if exists "Allow parcha_history access" on public.parcha_history;
create policy "Allow parcha_history access"
  on public.parcha_history for all using (true) with check (true);
