"use client";

import { useEffect, useState } from "react";
import Link from "next/link";

interface Stats {
  products: number;
  newOrders: number;
  outOfStock: number;
}

interface OrderItem {
  product_id: string;
  name: string;
  price: number | null;
  quantity: number;
}

interface Order {
  id: string;
  customer_name: string;
  phone: string;
  items: OrderItem[];
  total: number | null;
  status: string;
  created_at: string;
}

const STATUS_LABEL: Record<string, string> = {
  new: "جديد",
  confirmed: "مؤكد",
  delivered: "تم التوصيل",
  cancelled: "ملغي",
};

export default function AdminDashboard() {
  const [stats, setStats] = useState<Stats | null>(null);
  const [orders, setOrders] = useState<Order[]>([]);
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    Promise.all([
      fetch("/api/admin/stats").then((r) => r.json()),
      fetch("/api/admin/orders").then((r) => r.json()),
    ])
      .then(([s, o]) => {
        if (!s.ok) setError(s.error ?? "تعذّر تحميل البيانات");
        else setStats(s.stats);
        if (o.ok) setOrders(o.orders.filter((x: Order) => x.status === "new").slice(0, 5));
      })
      .catch(() => setError("تعذّر الاتصال بالسيرفر"))
      .finally(() => setLoading(false));
  }, []);

  if (loading) return <p className="py-10 text-center text-sm font-bold">جاري تحميل لوحة التحكم…</p>;
  if (error) {
    return (
      <div className="admin-card">
        <h1 className="text-xl font-black">لوحة التحكم</h1>
        <p className="mt-3 rounded-xl border border-amber-300 bg-amber-50 px-4 py-3 text-sm leading-relaxed text-amber-800">
          {error} — لو دي أول مرة، راجع خطوات الإعداد في ملف SETUP.md (إنشاء مشروع Supabase + مفاتيح Vercel).
        </p>
      </div>
    );
  }

  return (
    <div>
      <h1 className="text-2xl font-black md:text-3xl">أهلاً بيك في لوحة التحكم 👑</h1>
      <p className="mt-2 text-sm text-neutral-500">
        من هنا بتدير منتجاتك وأسعارك وطلباتك — أي تعديل بيظهر فوراً على الموقع.
      </p>

      <div className="mt-6 grid grid-cols-3 gap-3 md:gap-5">
        <Link href="/admin/products" className="admin-card !p-4 text-center md:!p-6">
          <p className="text-3xl font-black text-[#8a6d1a] md:text-4xl">{stats?.products ?? 0}</p>
          <p className="mt-1 text-xs font-black md:text-sm">منتج</p>
          <p className="mt-1 hidden text-xs text-neutral-400 md:block">إدارة المنتجات ←</p>
        </Link>
        <Link href="/admin/orders" className="admin-card !p-4 text-center md:!p-6">
          <p className="text-3xl font-black text-[#8a6d1a] md:text-4xl">{stats?.newOrders ?? 0}</p>
          <p className="mt-1 text-xs font-black md:text-sm">طلب جديد</p>
          <p className="mt-1 hidden text-xs text-neutral-400 md:block">شوف الطلبات ←</p>
        </Link>
        <Link href="/admin/prices" className="admin-card !p-4 text-center md:!p-6">
          <p className="text-3xl font-black text-[#8a6d1a] md:text-4xl">{stats?.outOfStock ?? 0}</p>
          <p className="mt-1 text-xs font-black md:text-sm">غير متاح</p>
          <p className="mt-1 hidden text-xs text-neutral-400 md:block">عدّل الأسعار ←</p>
        </Link>
      </div>

      <div className="mt-8 grid gap-5 md:grid-cols-2">
        <div className="admin-card">
          <h2 className="font-black">آخر الطلبات الجديدة 🧾</h2>
          {orders.length === 0 ? (
            <p className="mt-3 text-sm text-neutral-500">مفيش طلبات جديدة حالياً.</p>
          ) : (
            <ul className="mt-4 space-y-3">
              {orders.map((o) => (
                <li key={o.id} className="rounded-xl border border-neutral-200 p-3">
                  <div className="flex items-center justify-between gap-2">
                    <p className="text-sm font-black">{o.customer_name}</p>
                    <a href={`tel:${o.phone}`} dir="ltr" className="text-xs font-bold text-[#8a6d1a] underline">
                      {o.phone}
                    </a>
                  </div>
                  <p className="mt-1 text-xs text-neutral-500">
                    {o.items.map((i) => `${i.name} × ${i.quantity}`).join("، ")}
                    {o.total !== null ? ` — الإجمالي: ${o.total} ج.م` : " — السعر على واتساب"}
                  </p>
                  <p className="mt-1 text-[11px] text-neutral-400">
                    {new Date(o.created_at).toLocaleString("ar-EG")} · {STATUS_LABEL[o.status] ?? o.status}
                  </p>
                </li>
              ))}
            </ul>
          )}
          <Link href="/admin/orders" className="mt-4 inline-block text-xs font-bold text-[#8a6d1a] underline underline-offset-4">
            كل الطلبات ←
          </Link>
        </div>

        <div className="admin-card">
          <h2 className="font-black">روابط سريعة ⚡</h2>
          <div className="mt-4 grid gap-3">
            <Link href="/admin/products" className="rounded-xl bg-[#0B0B0B] px-4 py-3 text-sm font-black text-[#D4AF37]">
              ➕ إضافة منتج جديد
            </Link>
            <Link href="/admin/prices" className="rounded-xl border border-neutral-300 px-4 py-3 text-sm font-bold">
              💰 تعديل سعر بسرعة
            </Link>
            <Link href="/admin/catalog" className="rounded-xl border border-neutral-300 px-4 py-3 text-sm font-bold">
              🗂️ إضافة قسم أو ماركة
            </Link>
            <Link href="/" target="_blank" className="rounded-xl border border-neutral-300 px-4 py-3 text-sm font-bold">
              👀 عرض المتجر العام ↗
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
