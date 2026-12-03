"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

export default function SearchBar({
  defaultValue = "",
  placeholder = "ابحث عن موبايل أو إكسسوار… مثال: آيفون 15",
  large = false,
}: {
  defaultValue?: string;
  placeholder?: string;
  large?: boolean;
}) {
  const [q, setQ] = useState(defaultValue);
  const router = useRouter();
  return (
    <form
      role="search"
      onSubmit={(e) => {
        e.preventDefault();
        if (q.trim()) router.push(`/search?q=${encodeURIComponent(q.trim())}`);
      }}
      className={`flex w-full items-center gap-2 rounded-full border border-[#D4AF37]/60 bg-white px-4 shadow-sm ${
        large ? "py-1.5" : "py-1"
      }`}
    >
      <span aria-hidden="true" className="text-lg">🔍</span>
      <input
        type="search"
        value={q}
        onChange={(e) => setQ(e.target.value)}
        placeholder={placeholder}
        aria-label="بحث في المتجر"
        className="w-full bg-transparent text-sm text-neutral-900 outline-none placeholder:text-neutral-400"
      />
      <button
        type="submit"
        className="shrink-0 rounded-full bg-[#0B0B0B] px-4 py-2 text-xs font-bold text-[#D4AF37] transition hover:bg-[#C9A227] hover:text-black"
      >
        بحث
      </button>
    </form>
  );
}
