import Image from "next/image";
import Link from "next/link";
import { getStoreData } from "@/lib/store";
import { WHATSAPP_NUMBER, whatsappGeneralUrl } from "@/lib/whatsapp";
import SearchBar from "./SearchBar";

export default async function Header() {
  const { categories } = await getStoreData();
  const CATEGORIES = categories;
  return (
    <header className="sticky top-0 z-50 bg-[#0B0B0B] text-white shadow-lg">
      {/* top strip */}
      <div className="border-b border-[#D4AF37]/30 bg-[#111111]">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-1.5 text-[11px] md:px-8">
          <p className="font-medium text-[#D4AF37]">
            👑 الحكمدار ستور — موبايلات جديدة ومستعملة مفحوصة + صيانة
          </p>
          <a
            href={whatsappGeneralUrl()}
            target="_blank"
            rel="noopener noreferrer"
            className="hidden font-bold text-white hover:text-[#D4AF37] sm:block"
            dir="ltr"
          >
            واتساب {WHATSAPP_NUMBER}
          </a>
        </div>
      </div>
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-3 md:px-8">
        <Link href="/" className="flex items-center gap-3" aria-label="الحكمدار ستور — الرئيسية">
          <Image
            src="/logo.jpg"
            alt="الحكمدار ستور — AL-HAKAMDAR STORE"
            width={52}
            height={52}
            className="h-12 w-12 rounded-full border-2 border-[#D4AF37] object-cover"
            priority
          />
          <span className="leading-none">
            <span className="block text-lg font-black tracking-tight text-white">
              الحكمدار <span className="text-[#D4AF37]">ستور</span>
            </span>
            <span className="mt-1 block text-[10px] font-bold tracking-[0.3em] text-[#D4AF37]" dir="ltr">
              AL-HAKAMDAR STORE
            </span>
          </span>
        </Link>
        <div className="hidden w-full max-w-md md:block">
          <SearchBar />
        </div>
        <a
          href={whatsappGeneralUrl()}
          target="_blank"
          rel="noopener noreferrer"
          className="shrink-0 rounded-full bg-[#D4AF37] px-4 py-2.5 text-xs font-black text-black transition hover:bg-[#F1D97A]"
        >
          واتساب المتجر
        </a>
      </div>
      <nav
        className="flex gap-1 overflow-x-auto border-t border-white/10 px-4 py-2 md:justify-center md:px-8"
        aria-label="التنقل الرئيسي"
      >
        <Link href="/" className="whitespace-nowrap rounded-full px-3 py-1.5 text-xs font-bold text-white/90 hover:bg-white/10 hover:text-[#D4AF37]">
          الرئيسية
        </Link>
        {CATEGORIES.map((c) => (
          <Link
            key={c.slug}
            href={c.href}
            className="whitespace-nowrap rounded-full px-3 py-1.5 text-xs font-bold text-white/90 hover:bg-white/10 hover:text-[#D4AF37]"
          >
            {c.name}
          </Link>
        ))}
      </nav>
      <div className="border-t border-white/10 px-4 py-2 md:hidden">
        <SearchBar />
      </div>
    </header>
  );
}
