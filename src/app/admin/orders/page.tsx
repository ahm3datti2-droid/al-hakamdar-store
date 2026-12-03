"use client";

import { useCallback, useEffect, useState } from "react";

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

const STATUS_STYLE: Record<string, string> = {
  new: "bg-amber-100 text-amber-800",
  confirmed: "bg-blue-100 text-blue-800",
  delivered: "bg-green-100 text-green-700",
  cancelled: "bg-red-100 text-red-700",
};

export default function AdminOrdersPage() {
  const [orders, setOrders] = useState<Order[]>([]);
  const [filter, setFilter] = useState("all");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [msg, setMsg] = useState<string | null>(null);

  const load = useCallback(async () => {
    setLoading(true);
    try {
      const res = await fetch("/api/admin/orders").then((r) => r.json());
      if (!res.ok) throw new Error(res.error ?? "تعذّر تحميل الطلبات");
      setOrders(res.orders);
    } catch (e) {
      setError(e instanceof Error ? e.message : "تعذّر تحميل البيانات");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => { load(); }, [load]);

  async function changeStatus(order: Order, status: string) {
    const res = await fetch(`/api/admin/orders/${order.id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ status }),
    });
    const data = await res.json();
    if (!data.ok) {
      setMsg(`خطأ: ${data.error ?? ""}`);
      return;
    }
    setOrders((os) => os.map((o) => (o.id === order.id ? { ...o, status } : o)));
    setMsg("تم تحديث حالة الطلب ✓");
  }

  const shown = filter === "all" ? orders : orders.filter((o) => o.status === filter);

  if (loading) return <p className="py-10 text-center text-sm font-bold">جاري تحميل الطلبات…</p>;
  if (error) {
    return (
      <div className="admin-card">
        <h1 className="text-xl font-black">الطلبات</h1>
        <p className="mt-3 rounded-xl border border-amber-300 bg-amber-50 px-4 py-3 text-sm text-amber-800">{error}</p>
        <button onClick={load} className="admin-btn-ghost mt-4">إعادة المحاولة</button>
      </div>
    );
  }

  return (
    <div>
      <h1 className="text-2xl font-black">الطلبات 🧾</h1>
      <p className="mt-1 text-sm text-neutral-500">{orders.length} طلب — الأحدث أولاً.</p>
      {msg && (
        <p className={`mt-4 rounded-xl border px-4 py-3 text-sm font-bold ${msg.startsWith("خطأ") ? "border-red-300 bg-red-50 text-red-700" : "border-green-300 bg-green-50 text-green-700"}`}>
          {msg}
        </p>
      )}

      <div className="mt-5 flex gap-2 overflow-x-auto pb-1">
        {[{ v: "all", l: "الكل" }, ...Object.entries(STATUS_LABEL).map(([v, l]) => ({ v, l }))].map((f) => (
          <button
            key={f.v}
            onClick={() => setFilter(f.v)}
            className={`whitespace-nowrap rounded-full border px-4 py-2 text-xs font-bold ${filter === f.v ? "border-[#C9A227] bg-[#D4AF37] text-black" : "border-neutral-300 bg-white"}`}
          >
            {f.l}
          </button>
        ))}
      </div>

      <div className="mt-4 space-y-3">
        {shown.map((o) => (
          <div key={o.id} className="admin-card !p-4">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <p className="font-black">{o.customer_name}</p>
              <span className={`rounded-full px-3 py-1 text-[11px] font-bold ${STATUS_STYLE[o.status] ?? ""}`}>
                {STATUS_LABEL[o.status] ?? o.status}
              </span>
            </div>
            <div className="mt-2 flex flex-wrap gap-x-4 gap-y-1 text-xs text-neutral-500">
              <a href={`tel:${o.phone}`} dir="ltr" className="font-bold text-[#8a6d1a] underline">{o.phone}</a>
              <a
                href={`https://wa.me/2${o.phone.replace(/^0/, "")}`}
                target="_blank"
                rel="noopener noreferrer"
                className="font-bold text-green-700 underline"
              >
                واتساب العميل
              </a>
              <span>{new Date(o.created_at).toLocaleString("ar-EG")}</span>
              <span className="text-neutral-400" dir="ltr">#{o.id.slice(0, 8)}</span>
            </div>
            <ul className="mt-3 space-y-1 rounded-xl bg-neutral-50 p-3 text-sm">
              {o.items.map((item, i) => (
                <li key={i} className="flex justify-between gap-2">
                  <span>{item.name} × {item.quantity}</span>
                  <span className="font-bold">{item.price !== null ? `${item.price * item.quantity} ج.م` : "السعر على واتساب"}</span>
                </li>
              ))}
              <li className="flex justify-between gap-2 border-t border-neutral-200 pt-2 font-black">
                <span>الإجمالي</span>
                <span>{o.total !== null ? `${o.total} ج.م` : "يُحدد على واتساب"}</span>
              </li>
            </ul>
            <div className="mt-3">
              <label className="admin-label">تغيير الحالة</label>
              <select
                className="admin-input"
                value={o.status}
                onChange={(e) => changeStatus(o, e.target.value)}
              >
                {Object.entries(STATUS_LABEL).map(([v, l]) => (
                  <option key={v} value={v}>{l}</option>
                ))}
              </select>
            </div>
          </div>
        ))}
        {shown.length === 0 && (
          <p className="rounded-2xl border border-neutral-200 bg-white py-10 text-center text-sm font-bold">
            مفيش طلبات {filter !== "all" ? "بالحالة دي" : "لسه"} — الطلبات الجديدة من الموقع هتظهر هنا.
          </p>
        )}
      </div>
    </div>
  );
}
