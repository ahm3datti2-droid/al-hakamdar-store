import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { PRODUCTS, getCategory, getProduct, relatedProducts } from "@/data/products";
import ProductCard from "@/components/ProductCard";
import ProductVisual from "@/components/ProductVisual";
import { whatsappOrderUrl } from "@/lib/whatsapp";

export function generateStaticParams() {
  return PRODUCTS.map((p) => ({ id: p.id }));
}

export async function generateMetadata({
  params,
}: {
  params: { id: string };
}): Promise<Metadata> {
  const product = getProduct(params.id);
  if (!product) return { title: "المنتج غير موجود | الحكمدار ستور" };
  return {
    title: `${product.name} | الحكمدار ستور`,
    description: `${product.name} — ${product.condition}، ${product.specs.join("، ")}. السعر عبر واتساب.`,
    openGraph: {
      title: `${product.name} | الحكمدار ستور`,
      description: product.description,
      images: [{ url: "/logo.jpg", alt: product.name }],
    },
  };
}

export default function ProductPage({ params }: { params: { id: string } }) {
  const product = getProduct(params.id);
  if (!product) notFound();
  const mainCat = getCategory(product.categories[0]);

  return (
    <div className="mx-auto max-w-7xl px-4 py-12 md:px-8">
      <nav className="text-xs text-neutral-500" aria-label="مسار التنقل">
        <Link href="/" className="hover:underline">الرئيسية</Link>
        {" / "}
        {mainCat && (
          <>
            <Link href={mainCat.href} className="hover:underline">{mainCat.name}</Link>
            {" / "}
          </>
        )}
        <span className="font-bold text-neutral-900">{product.name}</span>
      </nav>

      <div className="mt-8 grid gap-10 md:grid-cols-2 md:gap-16">
        <div>
          <ProductVisual product={product} large />
          <p className="mt-3 text-center text-xs text-neutral-500">
            بطاقة توضيحية باسم الموديل — الصورة الحقيقية للمنتج تُضاف لاحقاً.
          </p>
        </div>
        <div>
          {product.badge && (
            <span className="rounded-full bg-[#D4AF37] px-3 py-1 text-[11px] font-black text-black">
              {product.badge}
            </span>
          )}
          <h1 className="mt-4 text-3xl font-black md:text-4xl">{product.name}</h1>
          <p className="mt-2 text-sm text-neutral-500">
            {product.categories.map((c) => getCategory(c)?.name).filter(Boolean).join(" · ")}
            {" · "}
            {product.brand}
          </p>
          <p className="mt-5 leading-relaxed text-neutral-700">{product.description}</p>

          <div className="mt-8 border-t border-neutral-200 pt-6">
            <h2 className="eyebrow text-neutral-900">الحالة</h2>
            <p className="mt-3 inline-block rounded-full border border-[#C9A227] bg-[#FBF3D5] px-4 py-2 text-sm font-bold">
              {product.condition}
            </p>
            {product.condition.startsWith("مستعمل") && (
              <p className="mt-3 text-sm leading-relaxed text-neutral-500">
                الموبايل مفحوص بالكامل قبل العرض: بطارية وشاشة وسماعة وكاميرا.
                اسأل عن تفاصيل الفحص على واتساب قبل الشراء.
              </p>
            )}
          </div>

          <div className="mt-8 border-t border-neutral-200 pt-6">
            <h2 className="eyebrow text-neutral-900">المواصفات</h2>
            <ul className="mt-3 grid gap-2 sm:grid-cols-2">
              {product.specs.map((s) => (
                <li key={s} className="rounded-xl border border-neutral-200 bg-white px-4 py-2.5 text-sm font-medium">
                  ✓ {s}
                </li>
              ))}
            </ul>
          </div>

          <p className="mt-8 text-2xl font-black">السعر عبر واتساب</p>
          <p className="mt-1 text-sm text-neutral-500">
            الأسعار لا تُنشر على الموقع — اسأل عن السعر وهنرد عليك بتأكيد التوفر.
          </p>
          <a
            href={whatsappOrderUrl(product.name)}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-6 block rounded-full bg-[#0B0B0B] px-6 py-4 text-center text-sm font-black text-[#D4AF37] transition hover:bg-[#C9A227] hover:text-black"
          >
            اطلب عبر واتساب — {product.name}
          </a>
          <p className="mt-3 text-center text-xs text-neutral-500">
            الرسالة هتوصل جاهزة باسم المنتج — زوّد أي سؤال قبل الإرسال.
          </p>
        </div>
      </div>

      <section className="mt-20 border-t border-neutral-200 pt-10">
        <h2 className="text-2xl font-black">منتجات مشابهة</h2>
        <div className="mt-8 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {relatedProducts(product).map((p) => (
            <ProductCard key={p.id} product={p} />
          ))}
        </div>
      </section>
    </div>
  );
}
