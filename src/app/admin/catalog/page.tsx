"use client";

import { useCallback, useEffect, useState } from "react";

interface Category { slug: string; name: string; tagline: string; icon: string; sort_order: number }
interface Brand { id: string; name: string }

export default function AdminCatalogPage() {
  const [categories, setCategories] = useState<Category[]>([]);
  const [brands, setBrands] = useState<Brand[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [msg, setMsg] = useState<string | null>(null);

  const [catName, setCatName] = useState("");
  const [catSlug, setCatSlug] = useState("");
  const [catTagline, setCatTagline] = useState("");
  const [catIcon, setCatIcon] = useState("📱");
  const [editingCat, setEditingCat] = useState<string | null>(null);

  const [brandName, setBrandName] = useState("");
  const [brandId, setBrandId] = useState("");
  const [editingBrand, setEditingBrand] = useState<string | null>(null);

  const load = useCallback(async () => {
    setLoading(true);
    try {
      const [c, b] = await Promise.all([
        fetch("/api/admin/categories").then((r) => r.json()),
        fetch("/api/admin/brands").then((r) => r.json()),
      ]);
      if (!c.ok) throw new Error(c.error ?? "تعذّر تحميل الأقسام");
      setCategories(c.categories);
      if (b.ok) setBrands(b.brands);
    } catch (e) {
      setError(e instanceof Error ? e.message : "تعذّر تحميل البيانات");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => { load(); }, [load]);

  async function saveCategory() {
    const res = await fetch(
      editingCat ? `/api/admin/categories/${editingCat}` : "/api/admin/categories",
      {
        method: editingCat ? "PUT" : "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name: catName, slug: catSlug || undefined, tagline: catTagline, icon: catIcon }),
      }
    );
    const data = await res.json();
    if (!data.ok) { setMsg(`خطأ: ${data.error ?? ""}`); return; }
    setMsg(editingCat ? "تم حفظ القسم ✓" : "تمت إضافة القسم ✓");
    setCatName(""); setCatSlug(""); setCatTagline(""); setCatIcon("📱"); setEditingCat(null);
    load();
  }

  async function deleteCategory(c: Category) {
    if (!window.confirm(`متأكد تحذف قسم «${c.name}»؟`)) return;
    const res = await fetch(`/api/admin/categories/${c.slug}`, { method: "DELETE" });
    const data = await res.json();
    if (!data.ok) { alert(`تعذّر الحذف: ${data.error ?? ""}`); return; }
    setMsg("تم حذف القسم ✓");
    load();
  }

  async function saveBrand() {
    const res = await fetch(
      editingBrand ? `/api/admin/brands/${editingBrand}` : "/api/admin/brands",
      {
        method: editingBrand ? "PUT" : "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name: brandName, id: brandId || undefined }),
      }
    );
    const data = await res.json();
    if (!data.ok) { setMsg(`خطأ: ${data.error ?? ""}`); return; }
    setMsg(editingBrand ? "تم حفظ الماركة ✓" : "تمت إضافة الماركة ✓");
    setBrandName(""); setBrandId(""); setEditingBrand(null);
    load();
  }

  async function deleteBrand(b: Brand) {
    if (!window.confirm(`متأكد تحذف ماركة «${b.name}»؟ المنتجات المربوطة بها هتبقى بدون ماركة.`)) return;
    const res = await fetch(`/api/admin/brands/${b.id}`, { method: "DELETE" });
    const data = await res.json();
    if (!data.ok) { alert(`تعذّر الحذف: ${data.error ?? ""}`); return; }
    setMsg("تم حذف الماركة ✓");
    load();
  }

  if (loading) return <p className="py-10 text-center text-sm font-bold">جاري تحميل الأقسام والماركات…</p>;
  if (error) {
    return (
      <div className="admin-card">
        <h1 className="text-xl font-black">الأقسام والماركات</h1>
        <p className="mt-3 rounded-xl border border-amber-300 bg-amber-50 px-4 py-3 text-sm text-amber-800">{error}</p>
        <button onClick={load} className="admin-btn-ghost mt-4">إعادة المحاولة</button>
      </div>
    );
  }

  return (
    <div>
      <h1 className="text-2xl font-black">الأقسام والماركات 🗂️</h1>
      {msg && (
        <p className={`mt-4 rounded-xl border px-4 py-3 text-sm font-bold ${msg.startsWith("خطأ") ? "border-red-300 bg-red-50 text-red-700" : "border-green-300 bg-green-50 text-green-700"}`}>
          {msg}
        </p>
      )}

      <section className="admin-card mt-6">
        <h2 className="text-lg font-black">الأقسام</h2>
        <p className="mt-1 text-xs text-neutral-500">الأقسام السبعة الأساسية (جديد/مستعمل/أندرويد/آيفون/إكسسوارات/صيانة/عروض) موجودة بالفعل — تقدر تضيف قسم جديد أو تعدّل الأسماء.</p>
        <div className="mt-4 space-y-2">
          {categories.map((c) => (
            <div key={c.slug} className="flex items-center justify-between gap-2 rounded-xl border border-neutral-200 px-4 py-3">
              <div className="min-w-0">
                <p className="font-bold">{c.icon} {c.name}</p>
                <p className="text-xs text-neutral-400" dir="ltr">/category/{c.slug}</p>
              </div>
              <div className="flex shrink-0 gap-2">
                <button
                  onClick={() => { setEditingCat(c.slug); setCatName(c.name); setCatSlug(c.slug); setCatTagline(c.tagline); setCatIcon(c.icon); }}
                  className="admin-btn-ghost !px-3 !py-2">تعديل</button>
                <button onClick={() => deleteCategory(c)} className="rounded-full border border-red-300 bg-white px-3 py-2 text-xs font-bold text-red-600">حذف</button>
              </div>
            </div>
          ))}
        </div>
        <div className="mt-5 grid gap-3 border-t border-neutral-200 pt-5 md:grid-cols-2">
          <div>
            <label className="admin-label">{editingCat ? "اسم القسم" : "اسم قسم جديد *"}</label>
            <input className="admin-input" value={catName} onChange={(e) => setCatName(e.target.value)} placeholder="مثال: ساعات ذكية" />
          </div>
          {!editingCat && (
            <div>
              <label className="admin-label">الرابط (slug بالإنجليزي — اختياري)</label>
              <input className="admin-input" dir="ltr" value={catSlug} onChange={(e) => setCatSlug(e.target.value)} placeholder="smartwatches" />
            </div>
          )}
          <div>
            <label className="admin-label">وصف قصير</label>
            <input className="admin-input" value={catTagline} onChange={(e) => setCatTagline(e.target.value)} placeholder="وصف القسم" />
          </div>
          <div>
            <label className="admin-label">أيقونة (إيموجي)</label>
            <input className="admin-input" value={catIcon} onChange={(e) => setCatIcon(e.target.value)} placeholder="📱" />
          </div>
          <div className="flex gap-3 md:col-span-2">
            <button onClick={saveCategory} className="admin-btn-gold">{editingCat ? "حفظ التعديل ✓" : "إضافة القسم ✓"}</button>
            {editingCat && <button onClick={() => { setEditingCat(null); setCatName(""); setCatSlug(""); setCatTagline(""); setCatIcon("📱"); }} className="admin-btn-ghost">إلغاء</button>}
          </div>
        </div>
      </section>

      <section className="admin-card mt-6">
        <h2 className="text-lg font-black">الماركات</h2>
        <div className="mt-4 space-y-2">
          {brands.map((b) => (
            <div key={b.id} className="flex items-center justify-between gap-2 rounded-xl border border-neutral-200 px-4 py-3">
              <p className="font-bold">{b.name} <span className="text-xs font-normal text-neutral-400" dir="ltr">({b.id})</span></p>
              <div className="flex shrink-0 gap-2">
                <button
                  onClick={() => { setEditingBrand(b.id); setBrandName(b.name); setBrandId(b.id); }}
                  className="admin-btn-ghost !px-3 !py-2">تعديل</button>
                <button onClick={() => deleteBrand(b)} className="rounded-full border border-red-300 bg-white px-3 py-2 text-xs font-bold text-red-600">حذف</button>
              </div>
            </div>
          ))}
        </div>
        <div className="mt-5 grid gap-3 border-t border-neutral-200 pt-5 md:grid-cols-2">
          <div>
            <label className="admin-label">{editingBrand ? "اسم الماركة" : "اسم ماركة جديدة *"}</label>
            <input className="admin-input" value={brandName} onChange={(e) => setBrandName(e.target.value)} placeholder="مثال: Honor" />
          </div>
          {!editingBrand && (
            <div>
              <label className="admin-label">المعرّف (id بالإنجليزي — اختياري)</label>
              <input className="admin-input" dir="ltr" value={brandId} onChange={(e) => setBrandId(e.target.value)} placeholder="honor" />
            </div>
          )}
          <div className="flex gap-3 md:col-span-2">
            <button onClick={saveBrand} className="admin-btn-gold">{editingBrand ? "حفظ التعديل ✓" : "إضافة الماركة ✓"}</button>
            {editingBrand && <button onClick={() => { setEditingBrand(null); setBrandName(""); setBrandId(""); }} className="admin-btn-ghost">إلغاء</button>}
          </div>
        </div>
      </section>
    </div>
  );
}
