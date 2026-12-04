import type { Metadata } from "next";
import Link from "next/link";
import { OFFERS } from "@/data/products";
import { whatsappGeneralUrl } from "@/lib/whatsapp";

export const metadata: Metadata = {
  title: "عروض الحكمدار ستور",
  description:
    "عروض الحكمدار ستور الحالية — خصومات وباقات بدون أسعار وهمية. التفاصيل والسعر على واتساب 01022064634.",
};

export default function OffersPage() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-12 md:px-8">
      <p className="eyebrow text-[#8a6d1a]">الحكمدار ستور</p>
      <h1 className="mt-3 text-4xl font-black md:text-5xl">عروض 🏷️</h1>
      <p className="mt-3 max-w-2xl leading-relaxed text-neutral-600">
        عروض المتجر الحالية — وصف العرض فقط، بدون نسبة خصم مخترعة أو سعر قديم
        وهمي. اسأل عن تفاصيل أي عرض على واتساب.
      </p>
      {OFFERS.length === 0 ? (
        <p className="mt-10 rounded-2xl border-2 border-dashed border-[#D4AF37] bg-[#FBF3D5] px-5 py-8 text-center text-sm leading-relaxed text-neutral-600">
          لا توجد عروض حالياً — اسألنا على واتساب عن أحدث العروض والخصومات.
        </p>
      ) : (
      <div className="mt-10 grid gap-5 md:grid-cols-2">
        {OFFERS.map((o) => (
          <article key={o.id} className="rounded-2xl border-2 border-dashed border-[#D4AF37] bg-[#FBF3D5] p-6">
            <h2 className="text-xl font-black">{o.title}</h2>
            <p className="mt-3 leading-relaxed text-neutral-600">{o.description}</p>
            <p className="mt-4 text-xs font-bold text-[#8a6d1a]">{o.appliesTo}</p>
            <a
              href={whatsappGeneralUrl(`أهلاً الحكمدار ستور، عايز أعرف تفاصيل عرض: ${o.title}`)}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-5 inline-block rounded-full bg-[#0B0B0B] px-5 py-2.5 text-xs font-black text-[#D4AF37] transition hover:bg-[#C9A227] hover:text-black"
            >
              اسأل عن العرض على واتساب
            </a>
          </article>
        ))}
      </div>
      )}
      <p className="mt-10 rounded-2xl bg-white px-5 py-4 text-center text-sm leading-relaxed text-neutral-600 shadow-sm">
        العروض قابلة للتغيير — تأكيد العرض والسعر بيكون على واتساب وقت الطلب.
        {" "}
        <Link href="/category/new-phones" className="font-bold underline underline-offset-4">
          تسوّق الموبايلات
        </Link>
      </p>
    </div>
  );
}
