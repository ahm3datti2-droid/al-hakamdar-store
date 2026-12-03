import { NextRequest } from "next/server";
import { getAdminSupabase } from "@/lib/supabase-server";
import { isNonEmptyString, isValidPhone, normalizePhone } from "@/lib/validate";
import { WHATSAPP_INTL } from "@/lib/whatsapp";

export const dynamic = "force-dynamic";

/**
 * طلب جديد من الموقع العام — متاح لأي زائر.
 * بيتحقق من البيانات على السيرفر، بيجيب سعر المنتج من قاعدة
 * البيانات (مش من اللي الزائر بعته)، ويحفظ الطلب.
 * لو Supabase مش مُعد، بيرجع رسالة توجّه الزائر للواتساب.
 */
export async function POST(req: NextRequest) {
  let body: unknown;
  try {
    body = await req.json();
  } catch {
    return Response.json({ ok: false, error: "بيانات غير صالحة" }, { status: 400 });
  }
  const b = body as Record<string, unknown>;

  if (!isNonEmptyString(b.customer_name, 80)) {
    return Response.json({ ok: false, error: "اكتب اسمك (حتى 80 حرف)" }, { status: 400 });
  }
  if (typeof b.phone !== "string" || !isValidPhone(b.phone)) {
    return Response.json({ ok: false, error: "رقم الموبايل غير صحيح — اكتب رقم مصري صحيح" }, { status: 400 });
  }
  if (typeof b.product_id !== "string" || !b.product_id.trim()) {
    return Response.json({ ok: false, error: "المنتج غير محدد" }, { status: 400 });
  }
  const quantity =
    typeof b.quantity === "number" && Number.isInteger(b.quantity)
      ? b.quantity
      : Number(b.quantity);
  if (!Number.isInteger(quantity) || quantity < 1 || quantity > 10) {
    return Response.json({ ok: false, error: "الكمية لازم تكون من 1 إلى 10" }, { status: 400 });
  }

  const db = getAdminSupabase();
  if (!db) {
    // لسه مفيش قاعدة بيانات — الطلب يتحول للواتساب
    return Response.json(
      {
        ok: false,
        error: "الطلبات المباشرة غير مفعّلة بعد — اطلب عبر واتساب",
        whatsapp_url: `https://wa.me/${WHATSAPP_INTL}`,
      },
      { status: 503 }
    );
  }

  const { data: product } = await db
    .from("products")
    .select("id, name, price, stock_status")
    .eq("id", b.product_id)
    .maybeSingle();
  if (!product) {
    return Response.json({ ok: false, error: "المنتج غير موجود" }, { status: 404 });
  }
  if (product.stock_status === "out_of_stock") {
    return Response.json({ ok: false, error: "المنتج غير متاح حالياً — اسأل عن توفره على واتساب" }, { status: 400 });
  }

  const price = product.price as number | null;
  const items = [
    { product_id: product.id, name: product.name, price, quantity },
  ];
  const total = price === null ? null : price * quantity;

  const { data: order, error } = await db
    .from("orders")
    .insert({
      customer_name: (b.customer_name as string).trim(),
      phone: normalizePhone(b.phone as string),
      items,
      total,
      status: "new",
    })
    .select("id")
    .single();
  if (error || !order) {
    return Response.json({ ok: false, error: "تعذّر حفظ الطلب — حاول تاني أو اطلب على واتساب" }, { status: 500 });
  }

  const lines = [
    "أهلاً الحكمدار ستور،",
    "عملت طلب جديد من الموقع:",
    `المنتج: ${product.name}`,
    `الكمية: ${quantity}`,
    price !== null ? `السعر: ${price} ج.م × ${quantity} = ${total} ج.م` : "السعر: عبر واتساب",
    `الاسم: ${(b.customer_name as string).trim()}`,
    `الموبايل: ${normalizePhone(b.phone as string)}`,
    `رقم الطلب: ${String(order.id).slice(0, 8)}`,
  ];
  const whatsapp_url = `https://wa.me/${WHATSAPP_INTL}?text=${encodeURIComponent(lines.join("\n"))}`;

  return Response.json({ ok: true, order_id: order.id, whatsapp_url }, { status: 201 });
}
