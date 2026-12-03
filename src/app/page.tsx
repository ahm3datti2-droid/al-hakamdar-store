import Image from "next/image";
import Link from "next/link";
import { OFFERS, MAINTENANCE_SERVICES } from "@/data/products";
import { getStoreData } from "@/lib/store";
import ProductCard from "@/components/ProductCard";
import SearchBar from "@/components/SearchBar";
import { whatsappGeneralUrl } from "@/lib/whatsapp";

export const dynamic = "force-dynamic";

export default async function HomePage() {
  const { categories: CATEGORIES, products: PRODUCTS } = await getStoreData();
  const featured = PRODUCTS.filter((p) => p.isFeatured);
  const newest = PRODUCTS.filter((p) => p.categories.includes("new-phones")).slice(0, 4);

  return (
    <div>
      {/* Hero */}
      <section className="bg-[#0B0B0B] text-white">
        <div className="mx-auto grid max-w-7xl gap-10 px-4 py-14 md:grid-cols-2 md:items-center md:px-8 md:py-20">
          <div>
            <p className="eyebrow text-[#D4AF37]">AL-HAKAMDAR STORE · 👑</p>
            <h1 className="mt-4 text-4xl font-black leading-tight md:text-5xl">
              موبايلك الجديد…{" "}
              <span className="gold-text">من عند الحكمدار</span>
            </h1>
            <p className="mt-4 max-w-xl text-base leading-relaxed text-white/75">
              موبايلات جديدة بعلبتها، ومستعملة مفحوصة قدامك بحالتها مكتوبة
              بصراحة — آيفون وأندرويد، إكسسوارات أصلية، وصيانة بضمان.
              السعر عبر واتساب، والطلب في رسالة واحدة.
            </p>
            <div className="mt-6">
              <SearchBar large placeholder="ابحث عن موبايل أو إكسسوار… مثال: آيفون 15" />
            </div>
            <div className="mt-8 flex flex-wrap items-center gap-4">
              <Link
                href="/category/new-phones"
                className="rounded-full bg-[#D4AF37] px-8 py-3.5 text-sm font-black text-black transition hover:bg-[#F1D97A]"
              >
                تسوّق الموبايلات الجديدة
              </Link>
              <Link
                href="/offers"
                className="rounded-full border border-[#D4AF37] px-8 py-3.5 text-sm font-black text-[#D4AF37] transition hover:bg-[#D4AF37] hover:text-black"
              >
                شوف العروض
              </Link>
            </div>
            <p className="mt-6 text-xs text-white/50">
              {PRODUCTS.length} منتج · فحص كامل قبل البيع · صيانة احترافية
            </p>
          </div>
          <div className="relative mx-auto w-full max-w-md">
            <div className="absolute -inset-3 rounded-full border-2 border-[#D4AF37]/40" aria-hidden="true" />
            <Image
              src="/logo.jpg"
              alt="الحكمدار ستور — AL-HAKAMDAR STORE"
              width={1024}
              height={1024}
              className="relative w-full rounded-full border-4 border-[#D4AF37] object-cover shadow-2xl shadow-[#D4AF37]/20"
              priority
            />
          </div>
        </div>
      </section>

      {/* Categories */}
      <section className="mx-auto max-w-7xl px-4 py-14 md:px-8">
        <div className="flex items-end justify-between gap-4">
          <div>
            <p className="eyebrow text-[#8a6d1a]">الأقسام</p>
            <h2 className="mt-2 text-2xl font-black md:text-3xl">اختار قسمك</h2>
          </div>
        </div>
        <div className="mt-8 grid grid-cols-2 gap-4 md:grid-cols-3 lg:grid-cols-4">
          {CATEGORIES.map((c) => (
            <Link
              key={c.slug}
              href={c.href}
              className="group rounded-2xl border border-neutral-200 bg-white p-5 shadow-sm transition hover:-translate-y-1 hover:border-[#D4AF37] hover:shadow-lg"
            >
              <span className="text-3xl" aria-hidden="true">{c.icon}</span>
              <h3 className="mt-3 text-base font-black text-neutral-900 group-hover:text-[#8a6d1a]">
                {c.name}
              </h3>
              <p className="mt-1 text-xs leading-relaxed text-neutral-500">{c.tagline}</p>
              <span className="mt-3 inline-block text-xs font-bold text-[#C9A227]">
                ادخل القسم ←
              </span>
            </Link>
          ))}
          <Link
            href="/search"
            className="group flex flex-col justify-center rounded-2xl bg-[#0B0B0B] p-5 text-white shadow-sm transition hover:-translate-y-1 hover:shadow-lg"
          >
            <span className="text-3xl" aria-hidden="true">🔍</span>
            <h3 className="mt-3 text-base font-black">مش لاقي موديلك؟</h3>
            <p className="mt-1 text-xs leading-relaxed text-white/70">
              ابحث في كل المتجر أو اسألنا على واتساب — نجيبهولك.
            </p>
            <span className="mt-3 inline-block text-xs font-bold text-[#D4AF37]">
              ابحث في المتجر ←
            </span>
          </Link>
        </div>
      </section>

      {/* Featured */}
      <section className="mx-auto max-w-7xl px-4 py-6 md:px-8">
        <div className="flex items-end justify-between gap-4 border-t border-neutral-200 pt-10">
          <h2 className="text-2xl font-black md:text-3xl">منتجات مميزة 👑</h2>
          <Link href="/category/new-phones" className="text-xs font-bold underline underline-offset-4">
            كل المنتجات
          </Link>
        </div>
        <div className="mt-8 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {featured.map((p) => (
            <ProductCard key={p.id} product={p} />
          ))}
        </div>
      </section>

      {/* New phones strip */}
      <section className="mx-auto max-w-7xl px-4 py-14 md:px-8">
        <div className="flex items-end justify-between gap-4 border-t border-neutral-200 pt-10">
          <h2 className="text-2xl font-black md:text-3xl">وصل حديثاً — موبايلات جديدة</h2>
          <Link href="/category/new-phones" className="text-xs font-bold underline underline-offset-4">
            كل الجديد
          </Link>
        </div>
        <div className="mt-8 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {newest.map((p) => (
            <ProductCard key={p.id} product={p} />
          ))}
        </div>
      </section>

      {/* Why us */}
      <section className="bg-[#0B0B0B] py-16 text-white">
        <div className="mx-auto max-w-7xl px-4 md:px-8">
          <p className="eyebrow text-[#D4AF37]">لماذا الحكمدار؟</p>
          <h2 className="mt-2 text-2xl font-black md:text-3xl">تشتري وانت مطمّن</h2>
          <div className="mt-10 grid gap-5 md:grid-cols-4">
            {[
              { icon: "✅", title: "فحص قبل البيع", text: "كل موبايل مستعمل مفحوص: بطارية وشاشة وسماعة وكاميرا — وحالته مكتوبة بصراحة." },
              { icon: "🛡️", title: "ضمان وثقة", text: "الموبايل الجديد بعلبته وضمانه، والمستعمل بفحص كامل قبل التسليم." },
              { icon: "🔧", title: "صيانة احترافية", text: "شاشات وبطاريات وسوفت وير — فحص وتشخيص قبل أي إصلاح، والتكلفة واضحة قبل ما نبدأ." },
              { icon: "💬", title: "رد سريع على واتساب", text: "اسأل عن السعر والتوفر على واتساب — رسالتك توصل جاهزة باسم المنتج." },
            ].map((f) => (
              <div key={f.title} className="rounded-2xl border border-[#D4AF37]/30 bg-[#111111] p-5">
                <span className="text-3xl" aria-hidden="true">{f.icon}</span>
                <h3 className="mt-3 font-black text-[#D4AF37]">{f.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-white/70">{f.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Offers preview */}
      <section className="mx-auto max-w-7xl px-4 py-14 md:px-8">
        <div className="flex items-end justify-between gap-4">
          <h2 className="text-2xl font-black md:text-3xl">عروض الحكمدار 🏷️</h2>
          <Link href="/offers" className="text-xs font-bold underline underline-offset-4">
            كل العروض
          </Link>
        </div>
        <div className="mt-8 grid gap-4 md:grid-cols-3">
          {OFFERS.slice(0, 3).map((o) => (
            <div key={o.id} className="rounded-2xl border-2 border-dashed border-[#D4AF37] bg-[#FBF3D5] p-5">
              <h3 className="font-black text-neutral-900">{o.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-neutral-600">{o.description}</p>
              <p className="mt-3 text-xs font-bold text-[#8a6d1a]">{o.appliesTo}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Maintenance teaser */}
      <section className="mx-auto max-w-7xl px-4 pb-6 md:px-8">
        <div className="grid gap-6 rounded-3xl bg-gradient-to-l from-[#0B0B0B] to-[#2a2305] p-8 text-white md:grid-cols-2 md:items-center">
          <div>
            <p className="eyebrow text-[#D4AF37]">قسم الصيانة</p>
            <h2 className="mt-2 text-2xl font-black md:text-3xl">موبايلك بايظ؟ صلّحه عند الحكمدار</h2>
            <p className="mt-3 leading-relaxed text-white/75">
              تغيير شاشة وبطارية، سوفت وير، مدخل شحن، سماعة ومايك — فحص
              وتشخيص العطل الأول، والتكلفة واضحة قبل الإصلاح.
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              <Link
                href="/maintenance"
                className="rounded-full bg-[#D4AF37] px-6 py-3 text-sm font-black text-black transition hover:bg-[#F1D97A]"
              >
                اطلب صيانة
              </Link>
              <a
                href={whatsappGeneralUrl("أهلاً الحكمدار ستور، عايز أصلّح موبايلي.")}
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-full border border-[#D4AF37] px-6 py-3 text-sm font-black text-[#D4AF37] transition hover:bg-[#D4AF37] hover:text-black"
              >
                اسأل على واتساب
              </a>
            </div>
          </div>
          <div className="grid grid-cols-2 gap-3">
            {MAINTENANCE_SERVICES.slice(0, 4).map((s) => (
              <div key={s.id} className="rounded-2xl bg-white/10 p-4">
                <span className="text-2xl" aria-hidden="true">{s.icon}</span>
                <p className="mt-2 text-sm font-bold">{s.name}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
