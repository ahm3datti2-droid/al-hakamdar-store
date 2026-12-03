"use client";

import { useState } from "react";
import type { Product } from "@/data/products";
import { formatPrice } from "@/lib/format";

/**
 * نموذج "اطلب الآن" — بيبعت الطلب لقاعدة البيانات
 * وبيظهر رابط واتساب جاهز بتفاصيل الطلب.
 */
export default function OrderForm({ product }: { product: Product }) {
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [quantity, setQuantity] = useState(1);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [done, setDone] = useState<{ orderId: string; whatsappUrl: string } | null>(null);

  const outOfStock = product.stockStatus === "out_of_stock";

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    setError(null);
    setLoading(true);
    const res = await fetch("/api/orders", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ product_id: product.id, customer_name: name, phone, quantity }),
    });
    const data = await res.json();
    setLoading(false);
    if (!data.ok) {
      setError(data.error ?? "تعذّر إرسال الطلب — حاول تاني أو اطلب على واتساب");
      return;
    }
    setDone({ orderId: data.order_id, whatsappUrl: data.whatsapp_url });
  }

  if (done) {
    return (
      <div className="mt-6 rounded-2xl border-2 border-[#D4AF37] bg-[#FBF3D5] p-5">
        <p className="text-lg font-black">تم استلام طلبك ✓</p>
        <p className="mt-2 text-sm leading-relaxed text-neutral-600">
          رقم طلبك: <span dir="ltr" className="font-bold">#{done.orderId.slice(0, 8)}</span>
          {" — "}هنأكد معاك على واتساب. دوس على الزر عشان تبعت تفاصيل الطلب على واتساب دلوقتي:
        </p>
        <a
          href={done.whatsappUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-4 block rounded-full bg-[#25D366] px-6 py-3.5 text-center text-sm font-black text-white transition hover:opacity-90"
        >
          تأكيد الطلب على واتساب
        </a>
      </div>
    );
  }

  return (
    <form onSubmit={submit} className="mt-6 rounded-2xl border border-neutral-200 bg-white p-5 shadow-sm">
      <h2 className="text-lg font-black">اطلب الآن 🛒</h2>
      <p className="mt-1 text-xs text-neutral-500">
        املأ بياناتك وهنأكد الطلب معاك على واتساب.
        {product.price !== null && product.price !== undefined
          ? ` الإجمالي: ${formatPrice(product.price * quantity)}`
          : " السعر بيتم تأكيده على واتساب."}
      </p>
      <div className="mt-4 grid gap-3 sm:grid-cols-2">
        <div>
          <label htmlFor="order-name" className="admin-label">اسمك *</label>
          <input
            id="order-name"
            className="admin-input"
            required
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="مثال: أحمد محمد"
          />
        </div>
        <div>
          <label htmlFor="order-phone" className="admin-label">رقم الموبايل *</label>
          <input
            id="order-phone"
            className="admin-input"
            type="tel"
            dir="ltr"
            required
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            placeholder="01xxxxxxxxx"
          />
        </div>
        <div>
          <label htmlFor="order-qty" className="admin-label">الكمية</label>
          <select
            id="order-qty"
            className="admin-input"
            value={quantity}
            onChange={(e) => setQuantity(Number(e.target.value))}
          >
            {[1, 2, 3, 4, 5].map((n) => (
              <option key={n} value={n}>{n}</option>
            ))}
          </select>
        </div>
      </div>
      {error && (
        <p role="alert" className="mt-4 rounded-xl border border-red-300 bg-red-50 px-4 py-3 text-sm font-bold text-red-700">
          {error}
        </p>
      )}
      <button
        type="submit"
        disabled={loading || outOfStock}
        className="admin-btn-dark mt-5 w-full"
      >
        {loading ? "جاري إرسال الطلب…" : outOfStock ? "المنتج غير متاح حالياً" : "تأكيد الطلب"}
      </button>
    </form>
  );
}
