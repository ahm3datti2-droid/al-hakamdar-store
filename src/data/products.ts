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

export const PRODUCTS: Product[] = [
  // ---------- موبايلات جديدة ----------
  {
    id: "iphone-15-pro-max",
    name: "iPhone 15 Pro Max",
    categories: ["new-phones", "iphone"],
    brand: "Apple",
    condition: "جديد",
    specs: ["شاشة 6.7 بوصة", "ذاكرة 256GB", "كاميرا 48MP", "شريحة A17 Pro"],
    description: "أقوى آيفون من أبل — هيكل تيتانيوم وكاميرا احترافية وأداء A17 Pro. جديد بعلبته. السعر وتأكيد التوفر على واتساب.",
    badge: "الأكثر طلباً",
    isFeatured: true,
    visual: "iphone",
    gradient: "linear-gradient(150deg,#2b2b2b 0%,#0b0b0b 55%,#1a1a1a 100%)",
  },
  {
    id: "iphone-15",
    name: "iPhone 15",
    categories: ["new-phones", "iphone"],
    brand: "Apple",
    condition: "جديد",
    specs: ["شاشة 6.1 بوصة", "ذاكرة 128GB", "كاميرا 48MP", "منفذ USB-C"],
    description: "آيفون 15 الجديد — تصميم أنيق وكاميرا 48MP ومنفذ USB-C. جديد بعلبته. السعر وتأكيد التوفر على واتساب.",
    isFeatured: true,
    visual: "iphone",
    gradient: "linear-gradient(150deg,#3a3f4a 0%,#14161c 55%,#232833 100%)",
  },
  {
    id: "samsung-s24-ultra",
    name: "Samsung Galaxy S24 Ultra",
    categories: ["new-phones", "android"],
    brand: "Samsung",
    condition: "جديد",
    specs: ["شاشة 6.8 بوصة", "ذاكرة 256GB", "كاميرا 200MP", "قلم S Pen"],
    description: "وحش سامسونج — كاميرا 200MP وقلم S Pen وأداء فائق. جديد بعلبته. السعر وتأكيد التوفر على واتساب.",
    badge: "الأكثر طلباً",
    isFeatured: true,
    visual: "android",
    gradient: "linear-gradient(150deg,#4a3f6b 0%,#1b1730 55%,#2c2447 100%)",
  },
  {
    id: "samsung-a55",
    name: "Samsung Galaxy A55",
    categories: ["new-phones", "android"],
    brand: "Samsung",
    condition: "جديد",
    specs: ["شاشة 6.6 بوصة", "ذاكرة 128GB", "كاميرا 50MP", "بطارية 5000mAh"],
    description: "اختيار ذكي من الفئة المتوسطة — شاشة ممتازة وبطارية تدوم اليوم كله. جديد بعلبته. السعر وتأكيد التوفر على واتساب.",
    visual: "android",
    gradient: "linear-gradient(150deg,#1d5c8a 0%,#0d2f47 55%,#144a6b 100%)",
  },
  {
    id: "xiaomi-redmi-note-13-pro",
    name: "Xiaomi Redmi Note 13 Pro",
    categories: ["new-phones", "android"],
    brand: "Xiaomi",
    condition: "جديد",
    specs: ["شاشة 6.67 بوصة AMOLED", "ذاكرة 256GB", "كاميرا 200MP", "شحن سريع 67W"],
    description: "قيمة ممتازة مقابل السعر — شاشة AMOLED وكاميرا 200MP وشحن سريع. جديد بعلبته. السعر وتأكيد التوفر على واتساب.",
    isFeatured: true,
    visual: "android",
    gradient: "linear-gradient(150deg,#8a5a1d 0%,#3d2708 55%,#6b4514 100%)",
  },
  {
    id: "oppo-reno-11",
    name: "Oppo Reno 11",
    categories: ["new-phones", "android"],
    brand: "Oppo",
    condition: "جديد",
    specs: ["شاشة 6.7 بوصة", "ذاكرة 256GB", "كاميرا بورتريه 32MP", "شحن سريع 67W"],
    description: "أوبو رينو 11 — تصميم أنيق وكاميرا بورتريه مميزة وشحن سريع. جديد بعلبته. السعر وتأكيد التوفر على واتساب.",
    visual: "android",
    gradient: "linear-gradient(150deg,#2f7d5b 0%,#0e3a28 55%,#1c5c40 100%)",
  },
  {
    id: "realme-11-pro-plus",
    name: "Realme 11 Pro+",
    categories: ["new-phones", "android"],
    brand: "Realme",
    condition: "جديد",
    specs: ["شاشة 6.7 بوصة منحنية", "ذاكرة 256GB", "كاميرا 200MP", "شحن سريع 100W"],
    description: "ريلمي 11 برو بلس — شاشة منحنية وشحن 100W وكاميرا 200MP. جديد بعلبته. السعر وتأكيد التوفر على واتساب.",
    visual: "android",
    gradient: "linear-gradient(150deg,#c9a227 0%,#5c4a08 55%,#8a6d1a 100%)",
  },
  {
    id: "vivo-v30",
    name: "Vivo V30",
    categories: ["new-phones", "android"],
    brand: "Vivo",
    condition: "جديد",
    specs: ["شاشة 6.78 بوصة AMOLED", "ذاكرة 256GB", "كاميرا 50MP", "بطارية 5000mAh"],
    description: "فيفو V30 — تصميم نحيف وأداء سلس وكاميرات قوية. جديد بعلبته. السعر وتأكيد التوفر على واتساب.",
    visual: "android",
    gradient: "linear-gradient(150deg,#5b2f7d 0%,#241038 55%,#3d1e5c 100%)",
  },

  // ---------- موبايلات استعمال ----------
  {
    id: "iphone-13-used",
    name: "iPhone 13 — مستعمل",
    categories: ["used-phones", "iphone"],
    brand: "Apple",
    condition: "مستعمل — ممتاز",
    specs: ["شاشة 6.1 بوصة", "ذاكرة 128GB", "كاميرا مزدوجة 12MP", "مفحوص بالكامل"],
    description: "آيفون 13 مستعمل بحالة ممتازة — مفحوص بالكامل قبل العرض، بطارية وشاشة سليمة. السعر وتأكيد التوفر على واتساب.",
    badge: "مفحوص",
    isFeatured: true,
    visual: "iphone",
    gradient: "linear-gradient(150deg,#4a4a4a 0%,#141414 55%,#2a2a2a 100%)",
  },
  {
    id: "iphone-12-used",
    name: "iPhone 12 — مستعمل",
    categories: ["used-phones", "iphone"],
    brand: "Apple",
    condition: "مستعمل — جيد جداً",
    specs: ["شاشة 6.1 بوصة", "ذاكرة 64GB", "كاميرا مزدوجة 12MP", "مفحوص بالكامل"],
    description: "آيفون 12 مستعمل بحالة جيدة جداً — مفحوص بالكامل قبل العرض. السعر وتأكيد التوفر على واتساب.",
    badge: "مفحوص",
    visual: "iphone",
    gradient: "linear-gradient(150deg,#5a5a6b 0%,#1a1a26 55%,#33334a 100%)",
  },
  {
    id: "samsung-s22-used",
    name: "Samsung Galaxy S22 — مستعمل",
    categories: ["used-phones", "android"],
    brand: "Samsung",
    condition: "مستعمل — ممتاز",
    specs: ["شاشة 6.1 بوصة", "ذاكرة 128GB", "كاميرا 50MP", "مفحوص بالكامل"],
    description: "جالاكسي S22 مستعمل بحالة ممتازة — مفحوص بالكامل قبل العرض. السعر وتأكيد التوفر على واتساب.",
    badge: "مفحوص",
    visual: "android",
    gradient: "linear-gradient(150deg,#3a5a7d 0%,#12283d 55%,#234a6b 100%)",
  },
  {
    id: "xiaomi-redmi-note-12-used",
    name: "Xiaomi Redmi Note 12 — مستعمل",
    categories: ["used-phones", "android"],
    brand: "Xiaomi",
    condition: "مستعمل — جيد جداً",
    specs: ["شاشة 6.67 بوصة AMOLED", "ذاكرة 128GB", "كاميرا 50MP", "مفحوص بالكامل"],
    description: "ريدمي نوت 12 مستعمل بحالة جيدة جداً — مفحوص بالكامل قبل العرض. السعر وتأكيد التوفر على واتساب.",
    badge: "مفحوص",
    visual: "android",
    gradient: "linear-gradient(150deg,#6b7d1d 0%,#2b3308 55%,#4a5c14 100%)",
  },

  // ---------- إكسسوارات ----------
  {
    id: "leather-case-iphone",
    name: "جراب جلد فاخر للآيفون",
    categories: ["accessories"],
    accessorySub: "cases",
    brand: "عام",
    condition: "جديد",
    specs: ["جلد طبيعي", "حماية من الصدمات", "متاح لموديلات آيفون"],
    description: "جراب جلد فاخر بملمس راقٍ وحماية قوية. اسأل عن الموديل المتاح والسعر على واتساب.",
    visual: "case",
    gradient: "linear-gradient(150deg,#8a5a3b 0%,#3d2708 55%,#6b4514 100%)",
  },
  {
    id: "clear-case",
    name: "جراب سيليكون شفاف",
    categories: ["accessories"],
    accessorySub: "cases",
    brand: "عام",
    condition: "جديد",
    specs: ["سيليكون مرن", "شفاف يبرز لون الموبايل", "حواف مرتفعة لحماية الكاميرا"],
    description: "جراب سيليكون شفاف خفيف وعملي — يحمي من غير ما يخفي شكل الموبايل. السعر على واتساب.",
    visual: "case",
    gradient: "linear-gradient(150deg,#9db8c9 0%,#3d5a6b 55%,#6b8a9d 100%)",
  },
  {
    id: "armor-case",
    name: "جراب حماية عسكري (Armor)",
    categories: ["accessories"],
    accessorySub: "cases",
    brand: "عام",
    condition: "جديد",
    specs: ["حماية عسكرية من السقوط", "زوايا ممتصة للصدمات", "خامة متينة"],
    description: "جراب Armor بحماية عسكرية — للي موبايله بيقع كتير. السعر على واتساب.",
    visual: "case",
    gradient: "linear-gradient(150deg,#4a4a4a 0%,#0b0b0b 55%,#2a2a2a 100%)",
  },
  {
    id: "ceramic-screen",
    name: "شاشة حماية سيراميك",
    categories: ["accessories"],
    accessorySub: "screen-protectors",
    brand: "عام",
    condition: "جديد",
    specs: ["مقاومة للكسر", "تغطية كاملة للشاشة", "تركيب مجاني في المتجر"],
    description: "شاشة حماية سيراميك قوية — والتركيب عندنا في المتجر مجاناً. السعر على واتساب.",
    isFeatured: true,
    visual: "screen",
    gradient: "linear-gradient(150deg,#2f7d8a 0%,#0e2f38 55%,#1c5c6b 100%)",
  },
  {
    id: "glass-9h-screen",
    name: "شاشة حماية زجاج 9H",
    categories: ["accessories"],
    accessorySub: "screen-protectors",
    brand: "عام",
    condition: "جديد",
    specs: ["صلابة 9H", "وضوح كامل", "تركيب مجاني في المتجر"],
    description: "شاشة حماية زجاج 9H بصلابة عالية ووضوح كامل — تركيب مجاني في المتجر. السعر على واتساب.",
    visual: "screen",
    gradient: "linear-gradient(150deg,#7d8a9d 0%,#2f3847 55%,#5c6b7d 100%)",
  },
  {
    id: "fast-charger-25w",
    name: "شاحن سريع 25W + كابل",
    categories: ["accessories"],
    accessorySub: "chargers",
    brand: "عام",
    condition: "جديد",
    specs: ["شحن سريع 25W", "كابل Type-C مرفق", "حماية من الحرارة"],
    description: "شاحن سريع أصلي الأداء مع كابل Type-C — شحن آمن وسريع. السعر على واتساب.",
    visual: "charger",
    gradient: "linear-gradient(150deg,#c9a227 0%,#5c4a08 55%,#8a6d1a 100%)",
  },
  {
    id: "braided-cable",
    name: "كابل Type-C مضفّر",
    categories: ["accessories"],
    accessorySub: "chargers",
    brand: "عام",
    condition: "جديد",
    specs: ["مضفّر ضد القطع", "طول 1 متر", "شحن ونقل بيانات"],
    description: "كابل Type-C مضفّر يعيش أطول من الكابل العادي. السعر على واتساب.",
    visual: "charger",
    gradient: "linear-gradient(150deg,#5b2f7d 0%,#241038 55%,#3d1e5c 100%)",
  },
  {
    id: "powerbank-20000",
    name: "باور بانك 20000mAh",
    categories: ["accessories"],
    accessorySub: "chargers",
    brand: "عام",
    condition: "جديد",
    specs: ["سعة 20000mAh", "منفذان USB", "شحن سريع"],
    description: "باور بانك 20000mAh — يشحن موبايلك أكتر من مرة في اليوم. السعر على واتساب.",
    visual: "powerbank",
    gradient: "linear-gradient(150deg,#1d5c8a 0%,#0d2f47 55%,#144a6b 100%)",
  },
  {
    id: "bluetooth-earbuds",
    name: "سماعات بلوتوث لاسلكية",
    categories: ["accessories"],
    accessorySub: "headphones",
    brand: "عام",
    condition: "جديد",
    specs: ["بلوتوث 5.3", "علبة شحن", "مايك للمكالمات"],
    description: "سماعات بلوتوث لاسلكية بصوت واضح وعلبة شحن. السعر على واتساب.",
    isFeatured: true,
    visual: "headphones",
    gradient: "linear-gradient(150deg,#2b2b2b 0%,#0b0b0b 55%,#3a3a3a 100%)",
  },
  {
    id: "typec-earphones",
    name: "سماعة سلكية Type-C",
    categories: ["accessories"],
    accessorySub: "headphones",
    brand: "عام",
    condition: "جديد",
    specs: ["منفذ Type-C", "صوت نقي", "مايك مدمج"],
    description: "سماعة سلكية Type-C بصوت نقي ومايك للمكالمات. السعر على واتساب.",
    visual: "headphones",
    gradient: "linear-gradient(150deg,#8a1d2f 0%,#3d0812 55%,#6b1420 100%)",
  },
  {
    id: "smartwatch-amoled",
    name: "ساعة ذكية بشاشة AMOLED",
    categories: ["accessories"],
    accessorySub: "smartwatches",
    brand: "عام",
    condition: "جديد",
    specs: ["شاشة AMOLED", "قياس نبض وأكسجين", "مكالمات بلوتوث"],
    description: "ساعة ذكية بشاشة AMOLED — تتبع صحي ومكالمات بلوتوث. السعر على واتساب.",
    isFeatured: true,
    visual: "watch",
    gradient: "linear-gradient(150deg,#2f7d5b 0%,#0e3a28 55%,#1c5c40 100%)",
  },
  {
    id: "smartwatch-sport",
    name: "ساعة ذكية رياضية",
    categories: ["accessories"],
    accessorySub: "smartwatches",
    brand: "عام",
    condition: "جديد",
    specs: ["مقاومة للماء", "أوضاع رياضية متعددة", "بطارية تدوم أيام"],
    description: "ساعة ذكية رياضية مقاومة للماء — رفيقك في التمرين. السعر على واتساب.",
    visual: "watch",
    gradient: "linear-gradient(150deg,#c96b27 0%,#5c2f08 55%,#8a4a1a 100%)",
  },
];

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

export const OFFERS: Offer[] = [
  {
    id: "case-with-phone",
    title: "خصم على الجرابات مع أي موبايل",
    description: "اشترِ أي موبايل من المتجر واحصل على خصم على الجراب — اسأل عن التفاصيل على واتساب.",
    appliesTo: "مع شراء أي موبايل جديد أو مستعمل",
  },
  {
    id: "free-screen-install",
    title: "تركيب شاشة الحماية مجاناً",
    description: "اشترِ شاشة الحماية من المتجر ونركّبها لك مجاناً وباحتراف — بدون فقاعات.",
    appliesTo: "عند شراء شاشة حماية من المتجر",
  },
  {
    id: "free-used-check",
    title: "فحص مجاني للموبايلات المستعملة",
    description: "قبل ما تشتري أي موبايل مستعمل، نفحصه قدامك: بطارية وشاشة وسماعة وكاميرا — مجاناً.",
    appliesTo: "عند شراء موبايل مستعمل",
  },
  {
    id: "maintenance-bundle",
    title: "خصم على الصيانة المزدوجة",
    description: "غيّر الشاشة والبطارية معاً في نفس الزيارة واحصل على خصم على خدمة الصيانة — اسأل عن التفاصيل على واتساب.",
    appliesTo: "تغيير شاشة + بطارية معاً",
  },
  {
    id: "accessory-bundle",
    title: "باقة الحماية الكاملة",
    description: "جراب + شاشة حماية + شاحن مع أي موبايل — بسعر باقة خاص، اسأل عنه على واتساب.",
    appliesTo: "مع شراء أي موبايل",
  },
];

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
