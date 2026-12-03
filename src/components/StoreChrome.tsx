"use client";

import { usePathname } from "next/navigation";
import { WHATSAPP_NUMBER, whatsappGeneralUrl } from "@/lib/whatsapp";

/**
 * إطار المتجر العام — بيخفي الهيدر والفوتر وزر الواتساب
 * في صفحات لوحة التحكم (/admin) عشان تظهر بشكل نظيف.
 * الهيدر والفوتر Server Components بيتبعتوا كـ props من الـ layout.
 */
export default function StoreChrome({
  children,
  header,
  footer,
}: {
  children: React.ReactNode;
  header: React.ReactNode;
  footer: React.ReactNode;
}) {
  const pathname = usePathname();
  const isAdmin = pathname?.startsWith("/admin");

  if (isAdmin) {
    return <main className="min-h-screen bg-[#faf8f2]">{children}</main>;
  }

  return (
    <>
      {header}
      <main className="min-h-[60vh]">{children}</main>
      {footer}
      <a
        href={whatsappGeneralUrl()}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={`تواصل واتساب — ${WHATSAPP_NUMBER}`}
        className="fixed bottom-5 left-5 z-50 flex h-14 w-14 items-center justify-center rounded-full bg-[#25D366] text-2xl text-white shadow-xl transition hover:scale-105"
      >
        <span aria-hidden="true">✆</span>
      </a>
    </>
  );
}
