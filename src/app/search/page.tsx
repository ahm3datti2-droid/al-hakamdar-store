import { searchStoreProducts } from "@/lib/store";
import ProductCard from "@/components/ProductCard";
import SearchBar from "@/components/SearchBar";

export const dynamic = "force-dynamic";

export default async function SearchPage({
  searchParams,
}: {
  searchParams: { q?: string };
}) {
  const q = searchParams.q ?? "";
  const results = await searchStoreProducts(q);

  return (
    <div className="mx-auto max-w-7xl px-4 py-12 md:px-8">
      <p className="eyebrow text-[#8a6d1a]">الحكمدار ستور</p>
      <h1 className="mt-3 text-4xl font-black md:text-5xl">بحث</h1>
      <div className="mt-6 max-w-xl">
        <SearchBar defaultValue={q} />
      </div>
      {q.trim() ? (
        <>
          <p className="mt-8 text-sm font-bold text-neutral-600">
            نتائج البحث عن «{q}»: {results.length} منتج
          </p>
          {results.length === 0 ? (
            <p className="mt-6 rounded-2xl border border-neutral-200 bg-white py-10 text-center text-sm font-bold">
              مفيش نتيجة مطابقة — جرّب كلمة تانية (مثال: آيفون، سامسونج، جراب، ساعة).
            </p>
          ) : (
            <div className="mt-8 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
              {results.map((p) => (
                <ProductCard key={p.id} product={p} />
              ))}
            </div>
          )}
        </>
      ) : (
        <p className="mt-8 text-sm leading-relaxed text-neutral-600">
          اكتب اسم موبايل أو إكسسوار في البحث فوق — مثال: آيفون 15، سامسونج، جراب، سماعات.
        </p>
      )}
    </div>
  );
}
