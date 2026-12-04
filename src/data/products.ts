/**
 * ============================================================
 *  الحكمدار ستور — كل بيانات المتجر في هذا الملف الواحد
 *  عدّل هنا فقط: الأسعار تُسأل عنها على واتساب (لا أسعار منشورة)
 *  لإضافة منتج: انسخ أي كتلة product وغيّر الـ id والاسم والقسم.
 * ============================================================
 */

export type CategorySlug =
  | "new-phones"
  | "used-phones"
  | "android"
  | "iphone"
  | "accessories"
  | "maintenance"
  | "offers";

export type AccessorySub =
  | "cases"
  | "screen-protectors"
  | "chargers"
  | "headphones"
  | "smartwatches";

export interface Category {
  slug: CategorySlug;
  name: string;
  tagline: string;
  /** route for the section card */
  href: string;
  icon: string;
}

export const CATEGORIES: Category[] = [
  {
    slug: "new-phones",
    name: "موبايلات جديدة",
    tagline: "أحدث الموديلات بعلبتها وضمانها",
    href: "/category/new-phones",
    icon: "📱",
  },
  {
    slug: "used-phones",
    name: "موبايلات استعمال",
    tagline: "مفحوصة ومضمونة — الحالة مكتوبة بصراحة",
    href: "/category/used-phones",
    icon: "♻️",
  },
  {
    slug: "android",
    name: "أندرويد",
    tagline: "سامسونج وشاومي وأوبو وريلمي وفيفو",
    href: "/category/android",
    icon: "🤖",
  },
  {
    slug: "iphone",
    name: "آيفون",
    tagline: "جديد ومستعمل — أصلي ومفحوص",
    href: "/category/iphone",
    icon: "🍏",
  },
  {
    slug: "accessories",
    name: "إكسسوارات",
    tagline: "جرابات، حماية، شواحن، سماعات، ساعات",
    href: "/category/accessories",
    icon: "🎧",
  },
  {
    slug: "maintenance",
    name: "صيانة",
    tagline: "شاشات وبطاريات وسوفت وير — فحص قبل الإصلاح",
    href: "/maintenance",
    icon: "🔧",
  },
  {
    slug: "offers",
    name: "عروض",
    tagline: "عروض المتجر الحالية — بدون أسعار وهمية",
    href: "/offers",
    icon: "🏷️",
  },
];

export const ACCESSORY_SUBS: { slug: AccessorySub; name: string }[] = [
  { slug: "cases", name: "جرابات وكفرات" },
  { slug: "screen-protectors", name: "شاشات حماية" },
  { slug: "chargers", name: "شواحن وكابلات" },
  { slug: "headphones", name: "سماعات" },
  { slug: "smartwatches", name: "ساعات ذكية" },
];

export type Condition = "جديد" | "مستعمل — ممتاز" | "مستعمل — جيد جداً";

export interface Product {
  id: string;
  name: string;
  /** categories this product appears under */
  categories: CategorySlug[];
  accessorySub?: AccessorySub;
  brand: string;
  condition: Condition;
  /** short honest spec list — no invented prices or availability claims */
  specs: string[];
  description: string;
  badge?: string;
  isFeatured?: boolean;
  /** visual kind for the elegant placeholder card */
  visual: "phone" | "iphone" | "android" | "case" | "screen" | "charger" | "headphones" | "watch" | "powerbank";
  gradient: string;
  /** من قاعدة البيانات — null يعني "السعر عبر واتساب" */
  price?: number | null;
  oldPrice?: number | null;
  stockStatus?: "available" | "out_of_stock";
  /** روابط صور مرفوعة — لو فاضية بيظهر الـ placeholder الأنيق */
  images?: string[];
}

export const PRODUCTS: Product[] = []; // المنتجات التجريبية اتحذفت — البيانات الحقيقية في Supabase

export function getCategory(slug: string): Category | undefined {
  return CATEGORIES.find((c) => c.slug === slug);
}

export function getProduct(id: string): Product | undefined {
  return PRODUCTS.find((p) => p.id === id);
}

export function productsInCategory(slug: CategorySlug): Product[] {
  return PRODUCTS.filter((p) => p.categories.includes(slug));
}

export function relatedProducts(product: Product, count = 4): Product[] {
  const same = PRODUCTS.filter(
    (p) =>
      p.id !== product.id &&
      p.categories.some((c) => product.categories.includes(c))
  );
  const others = PRODUCTS.filter(
    (p) => p.id !== product.id && !same.includes(p)
  );
  return [...same, ...others].slice(0, count);
}

export function searchProducts(query: string): Product[] {
  const q = query.trim();
  if (!q) return [];
  return PRODUCTS.filter((p) => {
    const hay = `${p.name} ${p.brand} ${p.description} ${p.specs.join(" ")} ${p.categories
      .map((c) => getCategory(c)?.name ?? "")
      .join(" ")}`;
    return hay.includes(q);
  });
}

/** العروض — وصف فقط، بدون نسبة خصم مخترعة أو سعر قديم وهمي */
export interface Offer {
  id: string;
  title: string;
  description: string;
  appliesTo: string;
}

export const OFFERS: Offer[] = []; // العروض التجريبية اتحذفت — تُضاف العروض الحقيقية من الأدمن لاحقاً

/** خدمات الصيانة — التكلفة تُحدد بعد الفحص، على واتساب */
export interface MaintenanceService {
  id: string;
  name: string;
  description: string;
  icon: string;
}

export const MAINTENANCE_SERVICES: MaintenanceService[] = [
  {
    id: "screen",
    name: "تغيير شاشة",
    description: "تغيير شاشة أصلية أو بديلة بجودة عالية — مع فحص اللمس قبل التسليم.",
    icon: "📱",
  },
  {
    id: "battery",
    name: "تغيير بطارية",
    description: "بطارية جديدة تعيد لموبايلك عمره — مع اختبار الشحن قبل التسليم.",
    icon: "🔋",
  },
  {
    id: "software",
    name: "سوفت وير وتحديثات",
    description: "سوفت وير، تحديث نظام، وحل مشاكل التعليق والفيروسات — مع نسخ احتياطي لبياناتك.",
    icon: "💾",
  },
  {
    id: "charging-port",
    name: "إصلاح مدخل الشحن",
    description: "تنظيف أو تغيير مدخل الشحن — موبايلك يرجع يشحن من أول مرة.",
    icon: "🔌",
  },
  {
    id: "speaker-mic",
    name: "إصلاح سماعة ومايك",
    description: "صوت ضعيف أو مايك مش شغال؟ نصلح السماعة والمايك ونختبرهم معاك.",
    icon: "🔊",
  },
  {
    id: "diagnosis",
    name: "فحص وتشخيص العطل",
    description: "مش عارف العطل إيه؟ نفحص الموبايل ونقولك العطل والتكلفة قبل أي إصلاح.",
    icon: "🔍",
  },
];
