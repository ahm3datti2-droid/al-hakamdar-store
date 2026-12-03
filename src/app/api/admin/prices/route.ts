import { NextRequest } from "next/server";
import { requireAdmin, adminErrorResponse, getAdminSupabase } from "@/lib/supabase-server";
import { parsePrice, STOCK_STATUSES } from "@/lib/validate";

export const dynamic = "force-dynamic";

/** جدول الأسعار السريع — كل المنتجات بسعرها وحالة توفرها */
export async function GET() {
  const check = await requireAdmin();
  if (!check.ok) return adminErrorResponse(check);
  const db = getAdminSupabase();
  if (!db) return Response.json({ ok: false, error: "Supabase غير مُعد" }, { status: 503 });
  const { data, error } = await db
    .from("products")
    .select("id, name, price, old_price, stock_status, categories(name)")
    .order("name", { ascending: true });
  if (error) return Response.json({ ok: false, error: error.message }, { status: 500 });
  return Response.json({ ok: true, products: data });
}

/** تعديل سعر منتج واحد بسرعة: {id, price, old_price, stock_status} */
export async function PATCH(req: NextRequest) {
  const check = await requireAdmin();
  if (!check.ok) return adminErrorResponse(check);
  const db = getAdminSupabase();
  if (!db) return Response.json({ ok: false, error: "Supabase غير مُعد" }, { status: 503 });

  let body: unknown;
  try {
    body = await req.json();
  } catch {
    return Response.json({ ok: false, error: "بيانات غير صالحة" }, { status: 400 });
  }
  const b = body as Record<string, unknown>;
  if (typeof b.id !== "string" || !b.id) {
    return Response.json({ ok: false, error: "معرّف المنتج مطلوب" }, { status: 400 });
  }
  const price = parsePrice(b.price);
  if (!price.ok) return Response.json({ ok: false, error: price.error }, { status: 400 });
  const oldPrice = parsePrice(b.old_price);
  if (!oldPrice.ok) return Response.json({ ok: false, error: oldPrice.error }, { status: 400 });
  if (price.value !== null && oldPrice.value !== null && oldPrice.value <= price.value) {
    return Response.json({ ok: false, error: "السعر القديم لازم يكون أكبر من السعر الحالي" }, { status: 400 });
  }
  if (
    typeof b.stock_status !== "string" ||
    !(STOCK_STATUSES as readonly string[]).includes(b.stock_status)
  ) {
    return Response.json({ ok: false, error: "حالة التوفر غير صالحة" }, { status: 400 });
  }

  const { data, error } = await db
    .from("products")
    .update({ price: price.value, old_price: oldPrice.value, stock_status: b.stock_status })
    .eq("id", b.id)
    .select("id, name, price, old_price, stock_status")
    .single();
  if (error) return Response.json({ ok: false, error: error.message }, { status: 500 });
  if (!data) return Response.json({ ok: false, error: "المنتج غير موجود" }, { status: 404 });
  return Response.json({ ok: true, product: data });
}
