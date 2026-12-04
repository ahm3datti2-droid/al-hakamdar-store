import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getCategory } from "@/data/products";
import { getStoreProduct, getRelatedProducts } from "@/lib/store";
import { formatPrice } from "@/lib/format";
import ProductCard from "@/components/ProductCard";
import ProductVisual from "@/components/ProductVisual";
import OrderForm from "@/components/OrderForm";
import { whatsappOrderUrl } from "@/lib/whatsapp";

export const dynamic = "force-dynamic";

export async function generateMetadata({
  params,
}: {
  params: { id: string };
}): Promise<Metadata> {
  const product = await getStoreProduct(params.id);
  if (!product) return { title: "المنتج غير موجود | الحكمدار ستور" };
  return {
    title: `${product.name} | الحكمدار ستور`,
    description: `${product.name} — ${product.condition}، ${product.specs.join("، ")}. السعر عبر واتساب.`,
    openGraph: {
      title: `${product.name} | الحكمدار ستور`,
      description: product.description,
      images: [{ url: product.images?.[0] ?? "/logo.jpg", alt: product.name }],
    },
  };
}

export default async function ProductPage({ params }: { params: { id: string } }) {
  const product = await getStoreProduct(params.id);
  if (!product) notFound();
  const mainCat = getCategory(product.categories[0]);
  const related = await getRelatedProducts(product);
  const outOfStock = product.stockStatus === "out_of_stock";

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
          {(!product.images || product.images.length === 0) && (
            <p className="mt-3 text-center text-xs text-neutral-500">
              بطاقة توضيحية باسم الموديل — الصورة الحقيقية للمنتج تُضاف لاحقاً.
            </p>
          )}
          {product.images && product.images.length > 1 && (
            <div className="mt-3 grid grid-cols-4 gap-2">
              {product.images.slice(1).map((url) => (
                // eslint-disable-next-line @next/next/no-img-element
                <img key={url} src={url} alt={product.name} className="aspect-square w-full rounded-xl bg-neutral-100 object-contain" loading="lazy" />
              ))}
            </div>
          )}
        </div>
        <div>
          {product.badge && (
            <span className="rounded-full bg-[#D4AF37] px-3 py-1 text-[11px] font-black text-black">
              {product.badge}
            </span>
          )}
          <h1 className="mt-4 text-3xl font-black md:text-4xl">{product.name}</h1>
          <p className="mt-2 text-sm text-neutral-500">
            {product.categories.map((c) => getCategory(c)?.name ?? c).filter(Boolean).join(" · ")}
            {" · "}
            {product.brand}
          </p>
          <p className="mt-5 leading-relaxed text-neutral-700">{product.description}</p>

          <div className="mt-8 border-t border-neutral-200 pt-6">
            <h2 className="eyebrow text-neutral-900">الحالة</h2>
            <p className="mt-3 inline-block rounded-full border border-[#C9A227] bg-[#FBF3D5] px-4 py-2 text-sm font-bold">
              {product.condition}
            </p>
            {outOfStock && (
              <p className="mt-3 inline-block rounded-full bg-red-100 px-4 py-2 text-sm font-bold text-red-700">
                غير متاح حالياً
              </p>
            )}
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

          {product.price !== null && product.price !== undefined ? (
            <div className="mt-8">
              <p className="text-2xl font-black">
                {formatPrice(product.price)}
                {product.oldPrice ? (
                  <span className="mr-3 text-base font-normal text-neutral-400 line-through">
                    {formatPrice(product.oldPrice)}
                  </span>
                ) : null}
              </p>
            </div>
          ) : (
            <>
              <p className="mt-8 text-2xl font-black">السعر عبر واتساب</p>
              <p className="mt-1 text-sm text-neutral-500">
                الأسعار لا تُنشر على الموقع — اسأل عن السعر وهنرد عليك بتأكيد التوفر.
              </p>
            </>
          )}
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

          <OrderForm product={product} />
        </div>
      </div>

      <section className="mt-20 border-t border-neutral-200 pt-10">
        <h2 className="text-2xl font-black">منتجات مشابهة</h2>
        <div className="mt-8 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {related.map((p) => (
            <ProductCard key={p.id} product={p} />
          ))}
        </div>
      </section>
    </div>
  );
}
