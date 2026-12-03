import Image from "next/image";
import Link from "next/link";
import { getStoreData } from "@/lib/store";
import { WHATSAPP_NUMBER, whatsappGeneralUrl } from "@/lib/whatsapp";

export default async function Footer() {
  const { categories } = await getStoreData();
  const CATEGORIES = categories;
  return (
    <footer className="mt-20 bg-[#0B0B0B] text-white">
      <div className="mx-auto grid max-w-7xl gap-10 px-4 py-14 md:grid-cols-4 md:px-8">
        <div>
          <div className="flex items-center gap-3">
            <Image
              src="/logo.jpg"
              alt="الحكمدار ستور"
              width={52}
              height={52}
              className="h-12 w-12 rounded-full border-2 border-[#D4AF37] object-cover"
            />
            <div>
              <p className="text-lg font-black">
                الحكمدار <span className="text-[#D4AF37]">ستور</span>
              </p>
              <p className="mt-1 text-[10px] font-bold tracking-[0.3em] text-[#D4AF37]" dir="ltr">
                AL-HAKAMDAR STORE
              </p>
            </div>
          </div>
          <p className="mt-5 max-w-xs text-sm leading-relaxed text-white/70">
            متجر موبايلات: جديد ومستعمل مفحوص، أندرويد وآيفون، إكسسوارات
            أصلية، وصيانة احترافية. السعر عبر واتساب.
          </p>
        </div>
        <div>
          <h3 className="text-xs font-black tracking-[0.2em] text-[#D4AF37]">الأقسام</h3>
          <ul className="mt-4 space-y-3 text-sm text-white/80">
            {CATEGORIES.slice(0, 5).map((c) => (
              <li key={c.slug}>
                <Link className="hover:text-[#D4AF37]" href={c.href}>{c.name}</Link>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <h3 className="text-xs font-black tracking-[0.2em] text-[#D4AF37]">المتجر</h3>
          <ul className="mt-4 space-y-3 text-sm text-white/80">
            <li><Link className="hover:text-[#D4AF37]" href="/maintenance">صيانة الموبايلات</Link></li>
            <li><Link className="hover:text-[#D4AF37]" href="/offers">العروض</Link></li>
            <li><Link className="hover:text-[#D4AF37]" href="/category/used-phones">موبايلات استعمال مفحوصة</Link></li>
            <li><Link className="hover:text-[#D4AF37]" href="/search">بحث في المتجر</Link></li>
          </ul>
        </div>
        <div>
          <h3 className="text-xs font-black tracking-[0.2em] text-[#D4AF37]">تواصل معنا</h3>
          <ul className="mt-4 space-y-3 text-sm text-white/80">
            <li>
              واتساب الطلبات:{" "}
              <a
                className="font-bold text-[#D4AF37] underline underline-offset-4"
                href={whatsappGeneralUrl()}
                target="_blank"
                rel="noopener noreferrer"
                dir="ltr"
              >
                {WHATSAPP_NUMBER}
              </a>
            </li>
            <li>العنوان يُضاف لاحقاً</li>
            <li>الأسعار وتأكيد التوفر عبر واتساب فقط.</li>
          </ul>
          <a
            href={whatsappGeneralUrl("أهلاً الحكمدار ستور، عايز أسأل عن موبايل.")}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-5 inline-block rounded-full bg-[#D4AF37] px-5 py-2.5 text-xs font-black text-black transition hover:bg-[#F1D97A]"
          >
            كلّمنا واتساب
          </a>
        </div>
      </div>
      <div className="border-t border-white/10 py-5 text-center text-xs text-white/50">
        © {new Date().getFullYear()} الحكمدار ستور — AL-HAKAMDAR STORE · جميع الحقوق محفوظة
      </div>
    </footer>
  );
}
