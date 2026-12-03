-- ============================================================
--  الحكمدار ستور — قاعدة البيانات (Supabase / Postgres)
--  شغّل هذا الملف في Supabase Dashboard → SQL Editor → New query
--  وبعدين شغّل seed.sql عشان البيانات الأولية
-- ============================================================

-- ---------- الأقسام ----------
create table if not exists public.categories (
  slug text primary key,
  name text not null,
  tagline text not null default '',
  icon text not null default '📱',
  href text not null,
  sort_order integer not null default 0,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

-- ---------- الماركات ----------
create table if not exists public.brands (
  id text primary key,
  name text not null,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

-- ---------- المنتجات ----------
create table if not exists public.products (
  id text primary key,
  name text not null,
  brand_id text references public.brands (id) on delete set null,
  category_id text not null references public.categories (slug) on delete restrict,
  accessory_sub text, -- cases | screen-protectors | chargers | headphones | smartwatches
  condition text not null default 'جديد'
    check (condition in ('جديد', 'مستعمل — ممتاز', 'مستعمل — جيد جداً')),
  description text not null default '',
  specs text[] not null default '{}',
  badge text,
  is_featured boolean not null default false,
  visual text not null default 'phone'
    check (visual in ('phone','iphone','android','case','screen','charger','headphones','watch','powerbank')),
  gradient text not null default 'linear-gradient(150deg,#2b2b2b 0%,#0b0b0b 55%,#1a1a1a 100%)',
  price numeric(12,2), -- NULL = "السعر عبر واتساب"
  old_price numeric(12,2), -- اختياري: سعر قبل الخصم (لازم يكون أكبر من price)
  stock_status text not null default 'available'
    check (stock_status in ('available', 'out_of_stock')),
  images text[] not null default '{}', -- روابط صور من bucket product-images
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  constraint old_price_gt_price check (old_price is null or price is null or old_price > price),
  constraint price_non_negative check (price is null or price >= 0),
  constraint old_price_non_negative check (old_price is null or old_price >= 0)
);

-- ---------- الطلبات ----------
create table if not exists public.orders (
  id uuid primary key default gen_random_uuid(),
  customer_name text not null,
  phone text not null,
  items jsonb not null default '[]'::jsonb, -- [{product_id, name, price, quantity}]
  total numeric(12,2), -- NULL لو فيه منتج سعره على واتساب
  status text not null default 'new'
    check (status in ('new', 'confirmed', 'delivered', 'cancelled')),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

-- ---------- فهارس ----------
create index if not exists products_category_idx on public.products (category_id);
create index if not exists products_brand_idx on public.products (brand_id);
create index if not exists products_featured_idx on public.products (is_featured);
create index if not exists orders_status_idx on public.orders (status);
create index if not exists orders_created_idx on public.orders (created_at desc);

-- ---------- تحديث updated_at تلقائياً ----------
create or replace function public.set_updated_at()
returns trigger language plpgsql as $$
begin
  new.updated_at = now();
  return new;
end;
$$;

drop trigger if exists categories_updated_at on public.categories;
create trigger categories_updated_at before update on public.categories
  for each row execute function public.set_updated_at();
drop trigger if exists brands_updated_at on public.brands;
create trigger brands_updated_at before update on public.brands
  for each row execute function public.set_updated_at();
drop trigger if exists products_updated_at on public.products;
create trigger products_updated_at before update on public.products
  for each row execute function public.set_updated_at();
drop trigger if exists orders_updated_at on public.orders;
create trigger orders_updated_at before update on public.orders
  for each row execute function public.set_updated_at();

-- ============================================================
--  Row Level Security (RLS)
--  إيميل الأدمن الوحيد: abwyadh209@gmail.com
--  ملحوظة: كود الموقع بيستخدم service-role من السيرفر فقط،
--  وسياسات RLS دي طبقة حماية إضافية لو حد حاول من المتصفح.
-- ============================================================
alter table public.categories enable row level security;
alter table public.brands enable row level security;
alter table public.products enable row level security;
alter table public.orders enable row level security;

-- قراءة عامة للأقسام والماركات والمنتجات (الموقع العام)
drop policy if exists "public read categories" on public.categories;
create policy "public read categories" on public.categories
  for select using (true);
drop policy if exists "public read brands" on public.brands;
create policy "public read brands" on public.brands
  for select using (true);
drop policy if exists "public read products" on public.products;
create policy "public read products" on public.products
  for select using (true);

-- الكتابة للأدمن فقط (من السيرفر بـ service-role، أو من أي عميل مسجّل بإيميل الأدمن)
drop policy if exists "admin write categories" on public.categories;
create policy "admin write categories" on public.categories
  for all using ((auth.jwt() ->> 'email') = 'abwyadh209@gmail.com')
  with check ((auth.jwt() ->> 'email') = 'abwyadh209@gmail.com');
drop policy if exists "admin write brands" on public.brands;
create policy "admin write brands" on public.brands
  for all using ((auth.jwt() ->> 'email') = 'abwyadh209@gmail.com')
  with check ((auth.jwt() ->> 'email') = 'abwyadh209@gmail.com');
drop policy if exists "admin write products" on public.products;
create policy "admin write products" on public.products
  for all using ((auth.jwt() ->> 'email') = 'abwyadh209@gmail.com')
  with check ((auth.jwt() ->> 'email') = 'abwyadh209@gmail.com');

-- الطلبات: أي زائر يقدر يعمل طلب (insert)، والقراءة والتعديل للأدمن فقط
drop policy if exists "public insert orders" on public.orders;
create policy "public insert orders" on public.orders
  for insert with check (true);
drop policy if exists "admin read orders" on public.orders;
create policy "admin read orders" on public.orders
  for select using ((auth.jwt() ->> 'email') = 'abwyadh209@gmail.com');
drop policy if exists "admin update orders" on public.orders;
create policy "admin update orders" on public.orders
  for update using ((auth.jwt() ->> 'email') = 'abwyadh209@gmail.com')
  with check ((auth.jwt() ->> 'email') = 'abwyadh209@gmail.com');

-- ============================================================
--  Storage: bucket صور المنتجات (قراءة عامة)
--  لو الـ bucket موجود أصلاً السطر ده مش هيعمل حاجة
-- ============================================================
insert into storage.buckets (id, name, public)
values ('product-images', 'product-images', true)
on conflict (id) do nothing;

drop policy if exists "public read product images" on storage.objects;
create policy "public read product images" on storage.objects
  for select using (bucket_id = 'product-images');

drop policy if exists "admin write product images" on storage.objects;
create policy "admin write product images" on storage.objects
  for all using (
    bucket_id = 'product-images'
    and (auth.jwt() ->> 'email') = 'abwyadh209@gmail.com'
  )
  with check (
    bucket_id = 'product-images'
    and (auth.jwt() ->> 'email') = 'abwyadh209@gmail.com'
  );

-- ============================================================
--  منح الصلاحيات على الجداول (GRANTS)
--  مهم: RLS لوحده لا يكفي — الجداول المنشأة بـ SQL خام لا تأخذ
--  منحاً تلقائية، فبدون هذه الأسطر يرجع خطأ 42501
--  "permission denied" حتى مع وجود السياسات.
--  الكتابة تظل مقيدة بسياسات RLS (إيميل الأدمن فقط).
-- ============================================================
grant select on public.categories, public.brands, public.products to anon, authenticated;
grant select, insert, update, delete on public.categories, public.brands, public.products to authenticated;
grant select, insert on public.orders to anon;
grant select, insert, update, delete on public.orders to authenticated;
grant all on all tables in schema public to service_role;
grant all on all sequences in schema public to service_role;
alter default privileges in schema public grant select on tables to anon, authenticated;
alter default privileges in schema public grant select, insert, update, delete on tables to authenticated;
alter default privileges in schema public grant all on tables to service_role;
