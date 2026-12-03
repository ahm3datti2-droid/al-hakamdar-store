"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useState } from "react";
import { getBrowserSupabase } from "@/lib/supabase";

const NAV = [
  { href: "/admin", label: "لوحة التحكم", icon: "🏠" },
  { href: "/admin/products", label: "المنتجات", icon: "📱" },
  { href: "/admin/prices", label: "الأسعار السريعة", icon: "💰" },
  { href: "/admin/catalog", label: "الأقسام والماركات", icon: "🗂️" },
  { href: "/admin/orders", label: "الطلبات", icon: "🧾" },
];

export default function AdminShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const router = useRouter();
  const [loggingOut, setLoggingOut] = useState(false);
  const isLogin = pathname === "/admin/login";

  async function logout() {
    setLoggingOut(true);
    const supabase = getBrowserSupabase();
    if (supabase) await supabase.auth.signOut();
    router.push("/admin/login");
    router.refresh();
  }

  return (
    <div className="min-h-screen bg-[#faf8f2]">
      <header className="sticky top-0 z-40 bg-[#0B0B0B] text-white shadow-lg">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-3 px-4 py-3 md:px-8">
          <Link href="/admin" className="flex items-center gap-2">
            <span className="text-xl" aria-hidden="true">👑</span>
            <span className="leading-none">
              <span className="block text-base font-black">الحكمدار ستور</span>
              <span className="mt-0.5 block text-[10px] font-bold tracking-[0.25em] text-[#D4AF37]">
                لوحة التحكم
              </span>
            </span>
          </Link>
          {!isLogin && (
            <div className="flex items-center gap-2">
              <Link
                href="/"
                target="_blank"
                className="rounded-full border border-[#D4AF37] px-4 py-2 text-xs font-bold text-[#D4AF37]"
              >
                عرض المتجر ↗
              </Link>
              <button
                onClick={logout}
                disabled={loggingOut}
                className="rounded-full bg-[#D4AF37] px-4 py-2 text-xs font-black text-black disabled:opacity-50"
              >
                {loggingOut ? "جاري…" : "تسجيل الخروج"}
              </button>
            </div>
          )}
        </div>
        {!isLogin && (
          <nav className="overflow-x-auto border-t border-[#D4AF37]/20">
            <div className="mx-auto flex max-w-7xl gap-1 px-4 py-2 md:px-8">
              {NAV.map((item) => {
                const active =
                  item.href === "/admin"
                    ? pathname === "/admin"
                    : pathname?.startsWith(item.href);
                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    className={`whitespace-nowrap rounded-full px-4 py-2 text-xs font-bold transition ${
                      active
                        ? "bg-[#D4AF37] text-black"
                        : "text-white/80 hover:bg-white/10 hover:text-white"
                    }`}
                  >
                    {item.icon} {item.label}
                  </Link>
                );
              })}
            </div>
          </nav>
        )}
      </header>
      <div className="mx-auto max-w-7xl px-4 py-6 md:px-8">{children}</div>
    </div>
  );
}
