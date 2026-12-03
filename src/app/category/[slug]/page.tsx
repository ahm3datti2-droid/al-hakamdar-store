import type { Metadata } from "next";
import { notFound } from "next/navigation";
import {
  ACCESSORY_SUBS,
  CATEGORIES,
  MAINTENANCE_SERVICES,
  OFFERS,
  getCategory,
  productsInCategory,
} from "@/data/products";
import CategoryClient from "./CategoryClient";

export function generateStaticParams() {
  return CATEGORIES.map((c) => ({ slug: c.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: { slug: string };
}): Promise<Metadata> {
  const cat = getCategory(params.slug);
  if (!cat) return { title: "القسم غير موجود | الحكمدار ستور" };
  return {
    title: `${cat.name} | الحكمدار ستور`,
    description: `${cat.name} — ${cat.tagline}. السعر عبر واتساب 01022064634.`,
  };
}

export default function CategoryPage({ params }: { params: { slug: string } }) {
  const cat = getCategory(params.slug);
  if (!cat) notFound();

  // Maintenance & offers are sections with their own pages — list their content here too.
  if (cat.slug === "maintenance") {
    return (
      <div className="mx-auto max-w-7xl px-4 py-12 md:px-8">
        <p className="eyebrow text-[#8a6d1a]">الحكمدار ستور</p>
        <h1 className="mt-3 text-4xl font-black md:text-5xl">صيانة</h1>
        <p className="mt-3 max-w-2xl leading-relaxed text-neutral-600">
          خدمات الصيانة في المتجر — فحص وتشخيص قبل أي إصلاح، والتكلفة على واتساب بعد الفحص.
        </p>
        <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {MAINTENANCE_SERVICES.map((s) => (
            <div key={s.id} className="rounded-2xl border border-neutral-200 bg-white p-5 shadow-sm">
              <span className="text-3xl" aria-hidden="true">{s.icon}</span>
              <h2 className="mt-3 font-black">{s.name}</h2>
              <p className="mt-2 text-sm leading-relaxed text-neutral-600">{s.description}</p>
            </div>
          ))}
        </div>
        <a
          href="/maintenance"
          className="mt-8 inline-block rounded-full bg-[#0B0B0B] px-8 py-3.5 text-sm font-black text-[#D4AF37] transition hover:bg-[#C9A227] hover:text-black"
        >
          اطلب صيانة من النموذج ←
        </a>
      </div>
    );
  }

  if (cat.slug === "offers") {
    return (
      <div className="mx-auto max-w-7xl px-4 py-12 md:px-8">
        <p className="eyebrow text-[#8a6d1a]">الحكمدار ستور</p>
        <h1 className="mt-3 text-4xl font-black md:text-5xl">عروض</h1>
        <p className="mt-3 max-w-2xl leading-relaxed text-neutral-600">
          عروض المتجر الحالية — وصف العرض فقط، بدون أسعار قديمة مخترعة. التفاصيل والسعر على واتساب.
        </p>
        <div className="mt-10 grid gap-4 md:grid-cols-2">
          {OFFERS.map((o) => (
            <div key={o.id} className="rounded-2xl border-2 border-dashed border-[#D4AF37] bg-[#FBF3D5] p-6">
              <h2 className="text-lg font-black">{o.title}</h2>
              <p className="mt-2 leading-relaxed text-neutral-600">{o.description}</p>
              <p className="mt-3 text-xs font-bold text-[#8a6d1a]">{o.appliesTo}</p>
            </div>
          ))}
        </div>
        <a
          href="/offers"
          className="mt-8 inline-block rounded-full bg-[#0B0B0B] px-8 py-3.5 text-sm font-black text-[#D4AF37] transition hover:bg-[#C9A227] hover:text-black"
        >
          كل العروض بالتفصيل ←
        </a>
      </div>
    );
  }

  const products = productsInCategory(cat.slug);
  return (
    <CategoryClient
      slug={cat.slug}
      name={cat.name}
      tagline={cat.tagline}
      products={products}
      subs={cat.slug === "accessories" ? ACCESSORY_SUBS : undefined}
    />
  );
}
