import Link from "next/link";
import type { Product } from "@/data/products";
import { getCategory } from "@/data/products";
import { whatsappOrderUrl, whatsappGeneralUrl } from "@/lib/whatsapp";
import { formatPrice } from "@/lib/format";
import ProductVisual from "./ProductVisual";

export default function ProductCard({ product }: { product: Product }) {
  const catNames = product.categories
    .map((c) => getCategory(c)?.name ?? c)
    .filter(Boolean)
    .join(" · ");
  const outOfStock = product.stockStatus === "out_of_stock";
  return (
    <article className="group flex flex-col overflow-hidden rounded-2xl border border-neutral-200 bg-white shadow-sm transition hover:border-[#D4AF37] hover:shadow-lg">
      <Link href={`/product/${product.id}`} className="block p-3 pb-0" aria-label={product.name}>
        <ProductVisual product={product} />
      </Link>
      <div className="flex flex-1 flex-col p-4">
        <div className="flex items-baseline justify-between gap-2">
          <span className="text-[11px] font-medium tracking-wide text-neutral-500">
            {catNames}
          </span>
          {product.badge && (
            <span className="shrink-0 rounded-full bg-[#D4AF37] px-2 py-0.5 text-[10px] font-bold text-black">
              {product.badge}
            </span>
          )}
        </div>
        <Link href={`/product/${product.id}`}>
          <h3 className="mt-2 text-base font-bold leading-snug text-neutral-900 hover:text-[#8a6d1a]">
            {product.name}
          </h3>
        </Link>
        <p className="mt-1 text-xs leading-relaxed text-neutral-500">
          {product.condition} · {product.brand}
        </p>
        {outOfStock ? (
          <p className="mt-2 text-sm font-bold text-red-600">غير متاح حالياً</p>
        ) : product.price !== null && product.price !== undefined ? (
          <p className="mt-2 text-sm font-black text-neutral-900">
            {formatPrice(product.price)}
            {product.oldPrice ? (
              <span className="mr-2 text-xs font-normal text-neutral-400 line-through">
                {formatPrice(product.oldPrice)}
              </span>
            ) : null}
          </p>
        ) : (
          <p className="mt-2 text-sm font-bold text-neutral-900">السعر عبر واتساب</p>
        )}
        <div className="mt-4 flex items-center gap-3">
          {outOfStock ? (
            <a
              href={whatsappGeneralUrl(`أهلاً الحكمدار ستور، منتج ${product.name} غير متاح — إمتى يتوفر؟`)}
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-full bg-[#0B0B0B] px-4 py-2.5 text-xs font-bold text-[#D4AF37] transition hover:bg-[#C9A227] hover:text-black"
            >
              اسأل عن التوفر
            </a>
          ) : (
            <a
              href={whatsappOrderUrl(product.name)}
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-full bg-[#0B0B0B] px-4 py-2.5 text-xs font-bold text-[#D4AF37] transition hover:bg-[#C9A227] hover:text-black"
            >
              اطلب عبر واتساب
            </a>
          )}
          <Link
            href={`/product/${product.id}`}
            className="text-xs font-bold text-neutral-600 underline underline-offset-4 hover:text-black"
          >
            التفاصيل
          </Link>
        </div>
      </div>
    </article>
  );
}
