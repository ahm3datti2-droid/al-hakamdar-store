/**
 * تحقق من المدخلات على السيرفر — كل API route محمي بيستخدم الدوال دي.
 * مفيش أي تحقق في المتصفح يعتمد عليه لوحده.
 */

export const CONDITIONS = ["جديد", "مستعمل — ممتاز", "مستعمل — جيد جداً"] as const;
export const VISUALS = [
  "phone", "iphone", "android", "case", "screen",
  "charger", "headphones", "watch", "powerbank",
] as const;
export const ACCESSORY_SUBS = [
  "cases", "screen-protectors", "chargers", "headphones", "smartwatches",
] as const;
export const STOCK_STATUSES = ["available", "out_of_stock"] as const;
export const ORDER_STATUSES = ["new", "confirmed", "delivered", "cancelled"] as const;

export function isNonEmptyString(v: unknown, max = 500): v is string {
  return typeof v === "string" && v.trim().length > 0 && v.trim().length <= max;
}

/** سعر: "" أو null أو undefined → null (السعر على واتساب). غير كده لازم رقم ≥ 0 */
export function parsePrice(v: unknown): { ok: true; value: number | null } | { ok: false; error: string } {
  if (v === null || v === undefined || v === "") return { ok: true, value: null };
  const n = typeof v === "number" ? v : Number(v);
  if (!Number.isFinite(n) || n < 0) return { ok: false, error: "السعر لازم يكون رقم أكبر من أو يساوي صفر" };
  return { ok: true, value: Math.round(n * 100) / 100 };
}

export function parseOptionalString(v: unknown, max = 500): string | null {
  if (v === null || v === undefined || v === "") return null;
  return typeof v === "string" ? v.trim().slice(0, max) : null;
}

export function parseStringArray(v: unknown, maxItems = 20, maxLen = 120): string[] | null {
  if (!Array.isArray(v)) return null;
  if (v.length > maxItems) return null;
  const out: string[] = [];
  for (const item of v) {
    if (typeof item !== "string") return null;
    const t = item.trim();
    if (t.length === 0 || t.length > maxLen) return null;
    out.push(t);
  }
  return out;
}

/** slug آمن للروابط: حروف وأرقام وشرطات فقط (عربي مسموح) */
export function slugify(input: string): string {
  return input
    .trim()
    .toLowerCase()
    .replace(/\s+/g, "-")
    .replace(/[^\u0600-\u06ffa-z0-9_-]/g, "")
    .replace(/-+/g, "-")
    .replace(/^-|-$/g, "")
    .slice(0, 60);
}

export function isValidPhone(raw: string): boolean {
  const cleaned = raw.replace(/[\s-]/g, "");
  return /^\+?\d{10,15}$/.test(cleaned);
}

export function normalizePhone(raw: string): string {
  return raw.replace(/[\s-]/g, "");
}

export interface ProductInput {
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
}

/** تحقق كامل من بيانات منتج — يرجع {ok:true,data} أو {ok:false,error} */
export function validateProductInput(
  body: unknown
): { ok: true; data: ProductInput } | { ok: false; error: string } {
  if (typeof body !== "object" || body === null) {
    return { ok: false, error: "بيانات غير صالحة" };
  }
  const b = body as Record<string, unknown>;

  if (!isNonEmptyString(b.name, 120)) return { ok: false, error: "اسم المنتج مطلوب (حتى 120 حرف)" };
  if (!isNonEmptyString(b.category_id, 80)) return { ok: false, error: "القسم مطلوب" };
  if (typeof b.condition !== "string" || !(CONDITIONS as readonly string[]).includes(b.condition)) {
    return { ok: false, error: "الحالة غير صالحة" };
  }
  if (b.accessory_sub !== null && b.accessory_sub !== undefined && b.accessory_sub !== "") {
    if (typeof b.accessory_sub !== "string" || !(ACCESSORY_SUBS as readonly string[]).includes(b.accessory_sub)) {
      return { ok: false, error: "القسم الفرعي غير صالح" };
    }
  }
  if (typeof b.visual !== "string" || !(VISUALS as readonly string[]).includes(b.visual)) {
    return { ok: false, error: "نوع العرض غير صالح" };
  }
  if (typeof b.stock_status !== "string" || !(STOCK_STATUSES as readonly string[]).includes(b.stock_status)) {
    return { ok: false, error: "حالة التوفر غير صالحة" };
  }
  const specs = b.specs === undefined ? [] : parseStringArray(b.specs);
  if (specs === null) return { ok: false, error: "المواصفات لازم تكون قائمة نصوص (حتى 20 بند)" };
  const images = b.images === undefined ? [] : parseStringArray(b.images, 10, 500);
  if (images === null) return { ok: false, error: "الصور لازم تكون قائمة روابط (حتى 10 صور)" };
  for (const u of images) {
    if (!/^https?:\/\//.test(u)) return { ok: false, error: "رابط صورة غير صالح" };
  }
  const price = parsePrice(b.price);
  if (!price.ok) return { ok: false, error: price.error };
  const oldPrice = parsePrice(b.old_price);
  if (!oldPrice.ok) return { ok: false, error: oldPrice.error };
  if (
    price.value !== null &&
    oldPrice.value !== null &&
    oldPrice.value <= price.value
  ) {
    return { ok: false, error: "السعر القديم لازم يكون أكبر من السعر الحالي" };
  }
  if (b.description !== undefined && typeof b.description !== "string") {
    return { ok: false, error: "الوصف غير صالح" };
  }
  if (typeof b.description === "string" && b.description.length > 2000) {
    return { ok: false, error: "الوصف طويل جداً (حتى 2000 حرف)" };
  }

  return {
    ok: true,
    data: {
      name: (b.name as string).trim(),
      brand_id:
        b.brand_id === null || b.brand_id === undefined || b.brand_id === ""
          ? null
          : String(b.brand_id),
      category_id: (b.category_id as string).trim(),
      accessory_sub:
        b.accessory_sub === null || b.accessory_sub === undefined || b.accessory_sub === ""
          ? null
          : (b.accessory_sub as string),
      condition: b.condition as string,
      description: typeof b.description === "string" ? b.description.trim() : "",
      specs,
      badge: parseOptionalString(b.badge, 40),
      is_featured: b.is_featured === true,
      visual: b.visual as string,
      gradient:
        typeof b.gradient === "string" && b.gradient.trim()
          ? b.gradient.trim().slice(0, 200)
          : "linear-gradient(150deg,#2b2b2b 0%,#0b0b0b 55%,#1a1a1a 100%)",
      price: price.value,
      old_price: oldPrice.value,
      stock_status: b.stock_status as string,
      images,
    },
  };
}
