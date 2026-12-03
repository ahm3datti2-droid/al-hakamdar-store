"use client";

import { useCallback, useEffect, useState } from "react";
import Image from "next/image";

interface Brand { id: string; name: string }
interface Category { slug: string; name: string }
interface Product {
  id: string; name: string; brand_id: string | null; category_id: string;
  accessory_sub: string | null; condition: string; description: string;
  specs: string[]; badge: string | null; is_featured: boolean; visual: string;
  gradient: string; price: number | null; old_price: number | null;
  stock_status: string; images: string[];
  brands?: { id: string; name: string } | null;
  categories?: { slug: string; name: string } | null;
}

const EMPTY: Product = {
  id: "", name: "", brand_id: null, category_id: "new-phones",
  accessory_sub: null, condition: "جديد", description: "",
  specs: [], badge: null, is_featured: false, visual: "phone",
  gradient: "linear-gradient(150deg,#2b2b2b 0%,#0b0b0b 55%,#1a1a1a 100%)",
  price: null, old_price: null, stock_status: "available", images: [],
};

const CONDITIONS = ["جديد", "مستعمل — ممتاز", "مستعمل — جيد جداً"];
const VISUALS = ["phone", "iphone", "android", "case", "screen", "charger", "headphones", "watch", "powerbank"];
const SUBS = [
  { slug: "", name: "— بدون قسم فرعي —" },
  { slug: "cases", name: "جرابات وكفرات" },
  { slug: "screen-protectors", name: "شاشات حماية" },
  { slug: "chargers", name: "شواحن وكابلات" },
  { slug: "headphones", name: "سماعات" },
  { slug: "smartwatches", name: "ساعات ذكية" },
];

export default function AdminProductsPage() {
  const [products, setProducts] = useState<Product[]>([]);
  const [brands, setBrands] = useState<Brand[]>([]);
  const [categories, setCategories] = useState<Category[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [form, setForm] = useState<Product>(EMPTY);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [showForm, setShowForm] = useState(false);
  const [saving, setSaving] = useState(false);
  const [uploading, setUploading] = useState(false);
  const [msg, setMsg] = useState<string | null>(null);

  const load = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const [p, b, c] = await Promise.all([
        fetch("/api/admin/products").then((r) => r.json()),
        fetch("/api/admin/brands").then((r) => r.json()),
        fetch("/api/admin/categories").then((r) => r.json()),
      ]);
      if (!p.ok) throw new Error(p.error ?? "تعذّر تحميل المنتجات");
      setProducts(p.products);
      if (b.ok) setBrands(b.brands);
      if (c.ok) setCategories(c.categories);
    } catch (e) {
      setError(e instanceof Error ? e.message : "تعذّر تحميل البيانات");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => { load(); }, [load]);

  function startAdd() {
    setForm(EMPTY);
    setEditingId(null);
    setShowForm(true);
    setMsg(null);
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function startEdit(p: Product) {
    setForm({ ...p, specs: [...(p.specs ?? [])] });
    setEditingId(p.id);
    setShowForm(true);
    setMsg(null);
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  async function save() {
    setSaving(true);
    setMsg(null);
    const payload = {
      ...form,
      price: form.price === null ? null : Number(form.price),
      old_price: form.old_price === null ? null : Number(form.old_price),
    };
    const res = await fetch(
      editingId ? `/api/admin/products/${editingId}` : "/api/admin/products",
      {
        method: editingId ? "PUT" : "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      }
    );
    const data = await res.json();
    setSaving(false);
    if (!data.ok) {
      setMsg(`خطأ: ${data.error ?? "تعذّر الحفظ"}`);
      return;
    }
    setMsg(editingId ? "تم حفظ التعديلات ✓" : "تمت إضافة المنتج ✓");
    setShowForm(false);
    setEditingId(null);
    load();
  }

  async function remove(p: Product) {
    if (!window.confirm(`متأكد تحذف «${p.name}»؟ الحذف نهائي.`)) return;
    const res = await fetch(`/api/admin/products/${p.id}`, { method: "DELETE" });
    const data = await res.json();
    if (!data.ok) {
      alert(`تعذّر الحذف: ${data.error ?? ""}`);
      return;
    }
    load();
  }

  async function uploadImage(file: File) {
    setUploading(true);
    const fd = new FormData();
    fd.append("file", file);
    const res = await fetch("/api/admin/upload", { method: "POST", body: fd });
    const data = await res.json();
    setUploading(false);
    if (!data.ok) {
      setMsg(`خطأ في الرفع: ${data.error ?? ""}`);
      return;
    }
    setForm((f) => ({ ...f, images: [...(f.images ?? []), data.url] }));
  }

  if (loading) return <p className="py-10 text-center text-sm font-bold">جاري تحميل المنتجات…</p>;
  if (error) {
    return (
      <div className="admin-card">
        <h1 className="text-xl font-black">المنتجات</h1>
        <p className="mt-3 rounded-xl border border-amber-300 bg-amber-50 px-4 py-3 text-sm text-amber-800">{error}</p>
        <button onClick={load} className="admin-btn-ghost mt-4">إعادة المحاولة</button>
      </div>
    );
  }

  return (
    <div>
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h1 className="text-2xl font-black">المنتجات 📱</h1>
          <p className="mt-1 text-sm text-neutral-500">{products.length} منتج — اضغط على منتج للتعديل، أو أضف منتجاً جديداً.</p>
        </div>
        <button onClick={startAdd} className="admin-btn-gold">➕ منتج جديد</button>
      </div>

      {msg && (
        <p className={`mt-4 rounded-xl border px-4 py-3 text-sm font-bold ${msg.startsWith("خطأ") ? "border-red-300 bg-red-50 text-red-700" : "border-green-300 bg-green-50 text-green-700"}`}>
          {msg}
        </p>
      )}

      {showForm && (
        <div className="admin-card mt-6">
          <h2 className="text-lg font-black">{editingId ? "تعديل منتج" : "منتج جديد"}</h2>
          <div className="mt-5 grid gap-4 md:grid-cols-2">
            <div>
              <label className="admin-label">اسم المنتج *</label>
              <input className="admin-input" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} placeholder="مثال: iPhone 15 Pro Max" />
            </div>
            <div>
              <label className="admin-label">الماركة</label>
              <select className="admin-input" value={form.brand_id ?? ""} onChange={(e) => setForm({ ...form, brand_id: e.target.value || null })}>
                <option value="">— بدون ماركة —</option>
                {brands.map((b) => <option key={b.id} value={b.id}>{b.name}</option>)}
              </select>
            </div>
            <div>
              <label className="admin-label">القسم *</label>
              <select className="admin-input" value={form.category_id} onChange={(e) => setForm({ ...form, category_id: e.target.value })}>
                {categories.map((c) => <option key={c.slug} value={c.slug}>{c.name}</option>)}
              </select>
            </div>
            <div>
              <label className="admin-label">القسم الفرعي (للإكسسوارات)</label>
              <select className="admin-input" value={form.accessory_sub ?? ""} onChange={(e) => setForm({ ...form, accessory_sub: e.target.value || null })}>
                {SUBS.map((s) => <option key={s.slug} value={s.slug}>{s.name}</option>)}
              </select>
            </div>
            <div>
              <label className="admin-label">الحالة *</label>
              <select className="admin-input" value={form.condition} onChange={(e) => setForm({ ...form, condition: e.target.value })}>
                {CONDITIONS.map((c) => <option key={c} value={c}>{c}</option>)}
              </select>
            </div>
            <div>
              <label className="admin-label">نوع العرض (أيقونة البطاقة)</label>
              <select className="admin-input" value={form.visual} onChange={(e) => setForm({ ...form, visual: e.target.value })}>
                {VISUALS.map((v) => <option key={v} value={v}>{v}</option>)}
              </select>
            </div>
            <div>
              <label className="admin-label">السعر (ج.م) — فاضي = السعر عبر واتساب</label>
              <input className="admin-input" type="number" min="0" inputMode="decimal" dir="ltr"
                value={form.price ?? ""} onChange={(e) => setForm({ ...form, price: e.target.value === "" ? null : Number(e.target.value) })} placeholder="مثال: 45000" />
            </div>
            <div>
              <label className="admin-label">السعر القديم (اختياري — لازم يكون أكبر من السعر)</label>
              <input className="admin-input" type="number" min="0" inputMode="decimal" dir="ltr"
                value={form.old_price ?? ""} onChange={(e) => setForm({ ...form, old_price: e.target.value === "" ? null : Number(e.target.value) })} placeholder="مثال: 50000" />
            </div>
            <div>
              <label className="admin-label">حالة التوفر</label>
              <select className="admin-input" value={form.stock_status} onChange={(e) => setForm({ ...form, stock_status: e.target.value })}>
                <option value="available">متاح</option>
                <option value="out_of_stock">غير متاح</option>
              </select>
            </div>
            <div>
              <label className="admin-label">شارة (اختياري — مثال: الأكثر طلباً)</label>
              <input className="admin-input" value={form.badge ?? ""} onChange={(e) => setForm({ ...form, badge: e.target.value || null })} placeholder="الأكثر طلباً" />
            </div>
            <div className="md:col-span-2">
              <label className="admin-label">الوصف</label>
              <textarea className="admin-input min-h-20" value={form.description} onChange={(e) => setForm({ ...form, description: e.target.value })} placeholder="وصف قصير وصادق عن المنتج…" />
            </div>
            <div className="md:col-span-2">
              <label className="admin-label">المواصفات — سطر لكل مواصفة</label>
              <textarea className="admin-input min-h-20" dir="rtl"
                value={(form.specs ?? []).join("\n")}
                onChange={(e) => setForm({ ...form, specs: e.target.value.split("\n").map((s) => s.trim()).filter(Boolean) })}
                placeholder={"شاشة 6.7 بوصة\nذاكرة 256GB\nكاميرا 48MP"} />
            </div>
            <div className="md:col-span-2">
              <label className="admin-label">الصور — ارفع من موبايلك (حتى 10 صور، كل صورة أقل من 5 ميجا)</label>
              <div className="flex flex-wrap gap-3">
                {(form.images ?? []).map((url) => (
                  <div key={url} className="relative h-20 w-20 overflow-hidden rounded-xl border border-neutral-300">
                    <Image src={url} alt="صورة المنتج" fill className="object-cover" sizes="80px" />
                    <button type="button" aria-label="حذف الصورة"
                      onClick={() => setForm((f) => ({ ...f, images: (f.images ?? []).filter((u) => u !== url) }))}
                      className="absolute left-1 top-1 flex h-6 w-6 items-center justify-center rounded-full bg-red-600 text-xs font-black text-white">✕</button>
                  </div>
                ))}
                <label className="flex h-20 w-20 cursor-pointer flex-col items-center justify-center rounded-xl border-2 border-dashed border-[#C9A227] bg-[#FBF3D5] text-center text-[11px] font-bold text-[#8a6d1a]">
                  {uploading ? "جاري الرفع…" : "＋ رفع صورة"}
                  <input type="file" accept="image/*" className="hidden"
                    onChange={(e) => { const f = e.target.files?.[0]; if (f) uploadImage(f); e.target.value = ""; }} />
                </label>
              </div>
              {(form.images ?? []).length === 0 && (
                <p className="mt-2 text-xs text-neutral-400">لو مفيش صور، الموقع بيعرض بطاقة أنيقة باسم الموديل لحد ما ترفع صور حقيقية.</p>
              )}
            </div>
            <label className="flex items-center gap-2 text-sm font-bold md:col-span-2">
              <input type="checkbox" checked={form.is_featured} onChange={(e) => setForm({ ...form, is_featured: e.target.checked })} className="h-5 w-5 accent-[#C9A227]" />
              منتج مميز (يظهر في قسم «منتجات مميزة» على الرئيسية)
            </label>
          </div>
          <div className="mt-6 flex flex-wrap gap-3">
            <button onClick={save} disabled={saving} className="admin-btn-gold">
              {saving ? "جاري الحفظ…" : editingId ? "حفظ التعديلات ✓" : "إضافة المنتج ✓"}
            </button>
            <button onClick={() => { setShowForm(false); setEditingId(null); }} className="admin-btn-ghost">إلغاء</button>
          </div>
        </div>
      )}

      <div className="mt-6 grid gap-3">
        {products.map((p) => (
          <div key={p.id} className="admin-card !p-4">
            <div className="flex items-start justify-between gap-3">
              <div className="min-w-0">
                <p className="font-black">{p.name}</p>
                <p className="mt-1 text-xs text-neutral-500">
                  {p.categories?.name ?? p.category_id} · {p.brands?.name ?? "بدون ماركة"} · {p.condition}
                  {p.is_featured ? " · ⭐ مميز" : ""}
                </p>
                <p className="mt-1 text-sm font-bold">
                  {p.price !== null && p.price !== undefined ? `${p.price} ج.م` : "السعر عبر واتساب"}
                  {p.old_price ? <span className="mr-2 text-xs font-normal text-neutral-400 line-through">{p.old_price} ج.م</span> : null}
                  {p.stock_status === "out_of_stock" && <span className="mr-2 rounded-full bg-red-100 px-2 py-0.5 text-[11px] font-bold text-red-700">غير متاح</span>}
                </p>
              </div>
              <div className="flex shrink-0 gap-2">
                <button onClick={() => startEdit(p)} className="admin-btn-ghost">تعديل</button>
                <button onClick={() => remove(p)} className="rounded-full border border-red-300 bg-white px-4 py-2.5 text-xs font-bold text-red-600 hover:bg-red-50">حذف</button>
              </div>
            </div>
          </div>
        ))}
        {products.length === 0 && (
          <p className="rounded-2xl border border-neutral-200 bg-white py-10 text-center text-sm font-bold">مفيش منتجات — أضف أول منتج من الزر فوق.</p>
        )}
      </div>
    </div>
  );
}
