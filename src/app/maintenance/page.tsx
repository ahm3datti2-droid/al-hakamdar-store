"use client";

import { useMemo, useState } from "react";
import { MAINTENANCE_SERVICES } from "@/data/products";
import { whatsappGeneralUrl, whatsappMaintenanceUrl } from "@/lib/whatsapp";

const DEVICES = [
  "آيفون",
  "سامسونج",
  "شاومي / ريدمي",
  "أوبو",
  "ريلمي",
  "فيفو",
  "ماركة تانية",
];

export default function MaintenancePage() {
  const [device, setDevice] = useState("");
  const [service, setService] = useState("");
  const [issue, setIssue] = useState("");

  const waUrl = useMemo(
    () =>
      whatsappMaintenanceUrl(
        device ? `${device}${service ? ` — ${service}` : ""}` : service,
        issue
      ),
    [device, service, issue]
  );

  return (
    <div className="mx-auto max-w-7xl px-4 py-12 md:px-8">
      <p className="eyebrow text-[#8a6d1a]">الحكمدار ستور</p>
      <h1 className="mt-3 text-4xl font-black md:text-5xl">صيانة الموبايلات 🔧</h1>
      <p className="mt-3 max-w-2xl leading-relaxed text-neutral-600">
        موبايلك بايظ؟ نفحصه ونشخّص العطل الأول، ونقولك التكلفة قبل أي إصلاح.
        التكلفة النهائية تُحدد بعد الفحص — على واتساب.
      </p>

      <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {MAINTENANCE_SERVICES.map((s) => (
          <button
            key={s.id}
            onClick={() => setService(s.name)}
            className={`rounded-2xl border p-5 text-start shadow-sm transition ${
              service === s.name
                ? "border-[#C9A227] bg-[#FBF3D5] ring-2 ring-[#D4AF37]"
                : "border-neutral-200 bg-white hover:border-[#D4AF37]"
            }`}
          >
            <span className="text-3xl" aria-hidden="true">{s.icon}</span>
            <h2 className="mt-3 font-black">{s.name}</h2>
            <p className="mt-2 text-sm leading-relaxed text-neutral-600">{s.description}</p>
          </button>
        ))}
      </div>

      <section className="mt-12 rounded-3xl bg-[#0B0B0B] p-6 text-white md:p-10">
        <h2 className="text-2xl font-black">اطلب صيانة — في دقيقة</h2>
        <p className="mt-2 text-sm leading-relaxed text-white/70">
          اختار نوع جهازك والخدمة، واكتب العطل — والرسالة تتبني لوحدها على واتساب.
        </p>
        <div className="mt-8 grid gap-5 md:grid-cols-2">
          <label className="block">
            <span className="text-xs font-black tracking-wide text-[#D4AF37]">نوع الجهاز</span>
            <select
              value={device}
              onChange={(e) => setDevice(e.target.value)}
              className="mt-2 w-full rounded-xl border border-white/20 bg-white/10 px-4 py-3 text-sm font-bold text-white outline-none [&>option]:text-black"
            >
              <option value="">اختار نوع الجهاز…</option>
              {DEVICES.map((d) => (
                <option key={d} value={d}>{d}</option>
              ))}
            </select>
          </label>
          <label className="block">
            <span className="text-xs font-black tracking-wide text-[#D4AF37]">الخدمة المطلوبة</span>
            <select
              value={service}
              onChange={(e) => setService(e.target.value)}
              className="mt-2 w-full rounded-xl border border-white/20 bg-white/10 px-4 py-3 text-sm font-bold text-white outline-none [&>option]:text-black"
            >
              <option value="">اختار الخدمة…</option>
              {MAINTENANCE_SERVICES.map((s) => (
                <option key={s.id} value={s.name}>{s.name}</option>
              ))}
            </select>
          </label>
          <label className="block md:col-span-2">
            <span className="text-xs font-black tracking-wide text-[#D4AF37]">وصف العطل</span>
            <textarea
              value={issue}
              onChange={(e) => setIssue(e.target.value)}
              rows={3}
              placeholder="مثال: الشاشة مكسورة واللمس مش شغال في الجزء اللي تحت…"
              className="mt-2 w-full rounded-xl border border-white/20 bg-white/10 px-4 py-3 text-sm text-white outline-none placeholder:text-white/40"
            />
          </label>
        </div>
        <div className="mt-8 flex flex-wrap gap-3">
          <a
            href={waUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="rounded-full bg-[#D4AF37] px-8 py-3.5 text-sm font-black text-black transition hover:bg-[#F1D97A]"
          >
            أرسل طلب الصيانة عبر واتساب
          </a>
          <a
            href={whatsappGeneralUrl("أهلاً الحكمدار ستور، عايز أستفسر عن الصيانة.")}
            target="_blank"
            rel="noopener noreferrer"
            className="rounded-full border border-[#D4AF37] px-8 py-3.5 text-sm font-black text-[#D4AF37] transition hover:bg-[#D4AF37] hover:text-black"
          >
            استفسار عام على واتساب
          </a>
        </div>
        <p className="mt-4 text-xs text-white/50">
          الرسالة هتوصل جاهزة بنوع الجهاز والخدمة والعطل — عدّلها قبل الإرسال لو حبيت.
        </p>
      </section>
    </div>
  );
}
