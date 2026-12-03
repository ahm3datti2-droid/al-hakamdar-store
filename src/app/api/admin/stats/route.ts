import { requireAdmin, adminErrorResponse, getAdminSupabase } from "@/lib/supabase-server";

export const dynamic = "force-dynamic";

/** إحصائيات لوحة التحكم */
export async function GET() {
  const check = await requireAdmin();
  if (!check.ok) return adminErrorResponse(check);
  const db = getAdminSupabase();
  if (!db) return Response.json({ ok: false, error: "Supabase غير مُعد" }, { status: 503 });

  const [productsRes, newOrdersRes, outRes] = await Promise.all([
    db.from("products").select("id", { count: "exact", head: true }),
    db.from("orders").select("id", { count: "exact", head: true }).eq("status", "new"),
    db.from("products").select("id", { count: "exact", head: true }).eq("stock_status", "out_of_stock"),
  ]);
  if (productsRes.error || newOrdersRes.error || outRes.error) {
    return Response.json({ ok: false, error: "تعذّر قراءة الإحصائيات" }, { status: 500 });
  }
  return Response.json({
    ok: true,
    stats: {
      products: productsRes.count ?? 0,
      newOrders: newOrdersRes.count ?? 0,
      outOfStock: outRes.count ?? 0,
    },
  });
}
