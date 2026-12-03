import { requireAdmin, adminErrorResponse, getAdminSupabase } from "@/lib/supabase-server";

export const dynamic = "force-dynamic";

/** قائمة الطلبات — الأحدث أولاً */
export async function GET() {
  const check = await requireAdmin();
  if (!check.ok) return adminErrorResponse(check);
  const db = getAdminSupabase();
  if (!db) return Response.json({ ok: false, error: "Supabase غير مُعد" }, { status: 503 });
  const { data, error } = await db
    .from("orders")
    .select("*")
    .order("created_at", { ascending: false })
    .limit(200);
  if (error) return Response.json({ ok: false, error: error.message }, { status: 500 });
  return Response.json({ ok: true, orders: data });
}
