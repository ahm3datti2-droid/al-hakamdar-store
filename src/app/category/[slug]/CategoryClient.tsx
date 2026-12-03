"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import type { Product } from "@/data/products";
import ProductCard from "@/components/ProductCard";

type Sort = "featured" | "name-asc" | "name-desc";

export default function CategoryClient({
  slug,
  name,
  tagline,
  products,
  subs,
}: {
  slug: string;
  name: string;
  tagline: string;
  products: Product[];
  subs?: { slug: string; name: string }[];
}) {
  const [condition, setCondition] = useState("الكل");
  const [brand, setBrand] = useState("الكل");
  const [sub, setSub] = useState("الكل");
  const [sort, setSort] = useState<Sort>("featured");

  const brands = useMemo(
    () => Array.from(new Set(products.map((p) => p.brand))).filter((b) => b !== "عام"),
    [products]
  );

  const filtered = useMemo(() => {
    let list = products.filter((p) => {
      if (condition !== "الكل" && p.condition !== condition) return false;
      if (brand !== "الكل" && p.brand !== brand) return false;
      if (sub !== "الكل" && p.accessorySub !== sub) return false;
      return true;
    });
    if (sort === "name-asc") list = [...list].sort((a, b) => a.name.localeCompare(b.name, "ar"));
    if (sort === "name-desc") list = [...list].sort((a, b) => b.name.localeCompare(a.name, "ar"));
    return list;
  }, [products, condition, brand, sub, sort]);

  const conditions = Array.from(new Set(products.map((p) => p.condition)));

  return (
    <div className="mx-auto max-w-7xl px-4 py-12 md:px-8">
      <nav className="text-xs text-neutral-500" aria-label="مسار التنقل">
        <Link href="/" className="hover:underline">الرئيسية</Link>
        {" / "}
        <span className="font-bold text-neutral-900">{name}</span>
      </nav>
      <p className="eyebrow mt-6 text-[#8a6d1a]">الحكمدار ستور</p>
      <h1 className="mt-3 text-4xl font-black md:text-5xl">{name}</h1>
      <p className="mt-3 max-w-2xl leading-relaxed text-neutral-600">{tagline} — السعر عبر واتساب.</p>

      {/* Filters */}
      <div className="mt-8 space-y-3 rounded-2xl border border-neutral-200 bg-white p-4 shadow-sm">
        {subs && (
          <div className="flex flex-wrap items-center gap-2" aria-label="أقسام الإكسسوارات الفرعية">
            <span className="text-xs font-black text-neutral-500">القسم الفرعي:</span>
            {[{ slug: "الكل", name: "كل الإكسسوارات" }, ...subs].map((s) => (
              <button
                key={s.slug}
                onClick={() => setSub(s.slug)}
                className={`rounded-full border px-4 py-2 text-xs font-bold transition ${
                  sub === s.slug
                    ? "border-[#C9A227] bg-[#D4AF37] text-black"
                    : "border-neutral-300 bg-white hover:border-[#C9A227]"
                }`}
              >
                {s.name}
              </button>
            ))}
          </div>
        )}
        <div className="flex flex-wrap items-center gap-2" aria-label="فلترة حسب الحالة">
          <span className="text-xs font-black text-neutral-500">الحالة:</span>
          {["الكل", ...conditions].map((c) => (
            <button
              key={c}
              onClick={() => setCondition(c)}
              className={`rounded-full border px-4 py-2 text-xs font-bold transition ${
                condition === c
                  ? "border-black bg-black text-white"
                  : "border-neutral-300 bg-white hover:border-black"
              }`}
            >
              {c}
            </button>
          ))}
        </div>
        {brands.length > 0 && (
          <div className="flex flex-wrap items-center gap-2" aria-label="فلترة حسب الماركة">
            <span className="text-xs font-black text-neutral-500">الماركة:</span>
            {["الكل", ...brands].map((b) => (
              <button
                key={b}
                onClick={() => setBrand(b)}
                className={`rounded-full border px-4 py-2 text-xs font-bold transition ${
                  brand === b
                    ? "border-black bg-black text-white"
                    : "border-neutral-300 bg-white hover:border-black"
                }`}
              >
                {b}
              </button>
            ))}
          </div>
        )}
        <div className="flex flex-wrap items-center justify-between gap-3 border-t border-neutral-100 pt-3">
          <p className="text-xs font-bold text-neutral-500">{filtered.length} منتج</p>
          <label className="flex items-center gap-2 text-xs font-bold text-neutral-500">
            ترتيب:
            <select
              value={sort}
              onChange={(e) => setSort(e.target.value as Sort)}
              className="rounded-full border border-neutral-300 bg-white px-3 py-2 text-xs font-bold text-neutral-900 outline-none"
            >
              <option value="featured">المميز أولاً</option>
              <option value="name-asc">الاسم: أ — ي</option>
              <option value="name-desc">الاسم: ي — أ</option>
            </select>
          </label>
        </div>
      </div>

      {filtered.length === 0 ? (
        <p className="mt-10 rounded-2xl border border-neutral-200 bg-white py-10 text-center text-sm font-bold">
          مفيش نتيجة مطابقة — جرّب تشيل الفلتر.
        </p>
      ) : (
        <div className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {filtered.map((p) => (
            <ProductCard key={p.id} product={p} />
          ))}
        </div>
      )}
      <p className="mt-10 rounded-2xl bg-[#FBF3D5] px-5 py-4 text-center text-sm leading-relaxed text-neutral-700">
        مش لاقي الموديل اللي عايزه؟ اسألنا على واتساب — ممكن نجيبهولك.
      </p>
    </div>
  );
}
