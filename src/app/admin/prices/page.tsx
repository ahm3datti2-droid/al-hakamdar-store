"use client";

import { useCallback, useEffect, useState } from "react";

interface Row {
  id: string;
  name: string;
  price: number | null;
  old_price: number | null;
  stock_status: string;
  categories?: { name: string } | null;
}

export default function AdminPricesPage() {
  const [rows, setRows] = useState<Row[]>([]);
  const [drafts, setDrafts] = useState<Record<string, Row>>({});
  const [saved, setSaved] = useState<Record<string, string>>({});
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const load = useCallback(async () => {
    setLoading(true);
    try {
      const res = await fetch("/api/admin/prices").then((r) => r.json());
      if (!res.ok) throw new Error(res.error ?? "تعذّر تحميل الأسعار");
      setRows(res.products);
      setDrafts({});
    } catch (e) {
      setError(e instanceof Error ? e.message : "تعذّر تحميل البيانات");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => { load(); }, [load]);

  function draft(id: string): Row {
    return drafts[id] ?? rows.find((r) => r.id === id)!;
  }

  function setDraft(id: string, patch: Partial<Row>) {
    setDrafts((d) => ({ ...d, [id]: { ...draft(id), ...patch } }));
    setSaved((s) => {
      const next = { ...s };
      delete next[id];
      return next;
    });
  }

  async function saveRow(id: string) {
    const d = draft(id);
    const res = await fetch("/api/admin/prices", {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        id,
        price: d.price,
        old_price: d.old_price,
        stock_status: d.stock_status,
      }),
    });
    const data = await res.json();
    if (!data.ok) {
      setSaved((s) => ({ ...s, [id]: `خطأ: ${data.error ?? ""}` }));
      return;
    }
    setRows((rs) => rs.map((r) => (r.id === id ? { ...r, ...data.product } : r)));
    setDrafts((ds) => {
      const next = { ...ds };
      delete next[id];
      return next;
    });
    setSaved((s) => ({ ...s, [id]: "تم الحفظ ✓" }));
  }

  if (loading) return <p className="py-10 text-center text-sm font-bold">جاري تحميل الأسعار…</p>;
  if (error) {
    return (
      <div className="admin-card">
        <h1 className="text-xl font-black">الأسعار السريعة</h1>
        <p className="mt-3 rounded-xl border border-amber-300 bg-amber-50 px-4 py-3 text-sm text-amber-800">{error}</p>
        <button onClick={load} className="admin-btn-ghost mt-4">إعادة المحاولة</button>
      </div>
    );
  }

  return (
    <div>
      <h1 className="text-2xl font-black">الأسعار السريعة 💰</h1>
      <p className="mt-1 text-sm leading-relaxed text-neutral-500">
        عدّل السعر أو السعر القديم أو حالة التوفر واضغط «حفظ» في نفس الصف — التعديل بيظهر فوراً على الموقع.
        سيب السعر فاضي لو السعر على واتساب.
      </p>

      <div className="mt-6 space-y-3">
        {rows.map((r) => {
          const d = draft(r.id);
          const dirty = JSON.stringify(d) !== JSON.stringify(r);
          return (
            <div key={r.id} className="admin-card !p-4">
              <div className="flex items-center justify-between gap-2">
                <div className="min-w-0">
                  <p className="truncate font-black">{r.name}</p>
                  <p className="text-xs text-neutral-400">{r.categories?.name ?? ""}</p>
                </div>
                <span className={`shrink-0 rounded-full px-2 py-0.5 text-[11px] font-bold ${d.stock_status === "available" ? "bg-green-100 text-green-700" : "bg-red-100 text-red-700"}`}>
                  {d.stock_status === "available" ? "متاح" : "غير متاح"}
                </span>
              </div>
              <div className="mt-3 grid grid-cols-2 gap-3 md:grid-cols-4 md:items-end">
                <div>
                  <label className="admin-label">السعر (ج.م)</label>
                  <input className="admin-input" type="number" min="0" inputMode="decimal" dir="ltr"
                    value={d.price ?? ""}
                    onChange={(e) => setDraft(r.id, { price: e.target.value === "" ? null : Number(e.target.value) })}
                    placeholder="واتساب" />
                </div>
                <div>
                  <label className="admin-label">السعر القديم</label>
                  <input className="admin-input" type="number" min="0" inputMode="decimal" dir="ltr"
                    value={d.old_price ?? ""}
                    onChange={(e) => setDraft(r.id, { old_price: e.target.value === "" ? null : Number(e.target.value) })}
                    placeholder="—" />
                </div>
                <div>
                  <label className="admin-label">التوفر</label>
                  <select className="admin-input" value={d.stock_status}
                    onChange={(e) => setDraft(r.id, { stock_status: e.target.value })}>
                    <option value="available">متاح</option>
                    <option value="out_of_stock">غير متاح</option>
                  </select>
                </div>
                <div>
                  <button onClick={() => saveRow(r.id)} disabled={!dirty} className="admin-btn-gold w-full !px-4 !py-3">
                    حفظ ✓
                  </button>
                </div>
              </div>
              {saved[r.id] && (
                <p className={`mt-2 text-xs font-bold ${saved[r.id].startsWith("خطأ") ? "text-red-600" : "text-green-600"}`}>
                  {saved[r.id]}
                </p>
              )}
            </div>
          );
        })}
        {rows.length === 0 && (
          <p className="rounded-2xl border border-neutral-200 bg-white py-10 text-center text-sm font-bold">مفيش منتجات — أضف منتجات من صفحة المنتجات الأول.</p>
        )}
      </div>
    </div>
  );
}
