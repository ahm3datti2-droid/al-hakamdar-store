/**
 * طبقة بيانات المتجر — السيرفر فقط.
 * بتقرأ من Supabase لو متغيرات البيئة موجودة،
 * ولو مش موجودة بترجع للبيانات الثابتة في src/data/products.ts
 * فالموقع عمره ما يقع.
 *
 * كل الصفحات العامة بتستخدم الدوال دي مع no-store،
 * فأي تعديل من لوحة التحكم بيظهر فوراً على الموقع.
 */
import { unstable_noStore as noStore } from "next/cache";
import { getServerSupabase } from "./supabase-server";
import {
  CATEGORIES as FALLBACK_CATEGORIES,
  PRODUCTS as FALLBACK_PRODUCTS,
  ACCESSORY_SUBS as FALLBACK_SUBS,
  type AccessorySub,
  type Category,
  type CategorySlug,
  type Condition,
  type Product,
} from "@/data/products";

export interface DbCategory {
  slug: string;
  name: string;
  tagline: string;
  icon: string;
  href: string;
  sort_order: number;
}

export interface DbBrand {
  id: string;
  name: string;
}

export interface DbProduct {
  id: string;
  name: string;
  brand_id: string | null;
  category_id: string;
  accessory_sub: string | null;
  condition: string;
  description: string;
  specs: string[];
  badge: string | null;
  is_featured: boolean;
  visual: string;
  gradient: string;
  price: number | null;
  old_price: number | null;
  stock_status: string;
  images: string[];
  created_at?: string;
}

export interface DbOrder {
  id: string;
  customer_name: string;
  phone: string;
  items: { product_id: string; name: string; price: number | null; quantity: number }[];
  total: number | null;
  status: string;
  created_at: string;
}

const ANDROID_BRANDS = ["samsung", "xiaomi", "oppo", "realme", "vivo"];

function toPublicCategory(row: DbCategory): Category {
  return {
    slug: row.slug as CategorySlug,
    name: row.name,
    tagline: row.tagline,
    href: row.href,
    icon: row.icon,
  };
}

function toPublicProduct(
  row: DbProduct,
  brandsById: Map<string, string>
): Product {
  const cats: CategorySlug[] = [row.category_id as CategorySlug];
  const brandName = row.brand_id ? brandsById.get(row.brand_id) ?? "" : "";
  // الأقسام المتداخلة: آيفون من ماركة Apple، وأندرويد من باقي الماركات
  if (row.brand_id === "apple" && !cats.includes("iphone")) cats.push("iphone");
  if (ANDROID_BRANDS.includes(row.brand_id ?? "") && !cats.includes("android")) {
    cats.push("android");
  }
  return {
    id: row.id,
    name: row.name,
    categories: cats,
    accessorySub: (row.accessory_sub as AccessorySub) || undefined,
    brand: brandName || "عام",
    condition: row.condition as Condition,
    specs: row.specs ?? [],
    description: row.description,
    badge: row.badge ?? undefined,
    isFeatured: row.is_featured,
    visual: row.visual as Product["visual"],
    gradient: row.gradient,
    price: row.price,
    oldPrice: row.old_price,
    stockStatus: row.stock_status as Product["stockStatus"],
    images: row.images ?? [],
  };
}

export interface StoreData {
  categories: Category[];
  products: Product[];
  brands: DbBrand[];
  fromDb: boolean;
}

async function fetchFromDb(): Promise<StoreData | null> {
  const supabase = getServerSupabase();
  if (!supabase) return null;
  const [catsRes, brandsRes, prodsRes] = await Promise.all([
    supabase.from("categories").select("*").order("sort_order", { ascending: true }),
    supabase.from("brands").select("*").order("name", { ascending: true }),
    supabase.from("products").select("*").order("created_at", { ascending: false }),
  ]);
  if (catsRes.error || brandsRes.error || prodsRes.error) return null;
  const brandsById = new Map<string, string>(
    (brandsRes.data as DbBrand[]).map((b) => [b.id, b.name])
  );
  return {
    categories: (catsRes.data as DbCategory[]).map(toPublicCategory),
    products: (prodsRes.data as DbProduct[]).map((p) => toPublicProduct(p, brandsById)),
    brands: brandsRes.data as DbBrand[],
    fromDb: true,
  };
}

function fallbackData(): StoreData {
  return {
    categories: FALLBACK_CATEGORIES,
    products: FALLBACK_PRODUCTS.map((p) => ({
      ...p,
      price: null,
      oldPrice: null,
      stockStatus: "available" as const,
      images: [] as string[],
    })),
    brands: Array.from(new Set(FALLBACK_PRODUCTS.map((p) => p.brand))).map((b) => ({
      id: b.toLowerCase(),
      name: b,
    })),
    fromDb: false,
  };
}

/** كل بيانات المتجر — من قاعدة البيانات أو من البيانات الثابتة */
export async function getStoreData(): Promise<StoreData> {
  noStore();
  const db = await fetchFromDb().catch(() => null);
  return db ?? fallbackData();
}

export async function getStoreCategories(): Promise<Category[]> {
  return (await getStoreData()).categories;
}

export async function getStoreProducts(): Promise<Product[]> {
  return (await getStoreData()).products;
}

export async function getStoreProduct(id: string): Promise<Product | null> {
  const { products } = await getStoreData();
  return products.find((p) => p.id === id) ?? null;
}

export async function getStoreProductsInCategory(slug: string): Promise<Product[]> {
  const { products } = await getStoreData();
  return products.filter((p) => p.categories.includes(slug as CategorySlug));
}

export async function getRelatedProducts(product: Product, count = 4): Promise<Product[]> {
  const { products } = await getStoreData();
  const same = products.filter(
    (p) => p.id !== product.id && p.categories.some((c) => product.categories.includes(c))
  );
  const others = products.filter((p) => p.id !== product.id && !same.includes(p));
  return [...same, ...others].slice(0, count);
}

export async function searchStoreProducts(query: string): Promise<Product[]> {
  const q = query.trim();
  if (!q) return [];
  const { products } = await getStoreData();
  return products.filter((p) => {
    const hay = `${p.name} ${p.brand} ${p.description} ${p.specs.join(" ")}`;
    return hay.includes(q);
  });
}

export function getAccessorySubs() {
  return FALLBACK_SUBS;
}
