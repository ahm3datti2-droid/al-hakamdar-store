import { NextRequest } from "next/server";
import { requireAdmin, adminErrorResponse, getAdminSupabase } from "@/lib/supabase-server";
import { ORDER_STATUSES } from "@/lib/validate";

export const dynamic = "force-dynamic";

/** تغيير حالة طلب: {status} */
export async function PATCH(req: NextRequest, { params }: { params: { id: string } }) {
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
  const status = (body as Record<string, unknown>).status;
  if (typeof status !== "string" || !(ORDER_STATUSES as readonly string[]).includes(status)) {
    return Response.json({ ok: false, error: "حالة الطلب غير صالحة" }, { status: 400 });
  }
  const { data, error } = await db
    .from("orders")
    .update({ status })
    .eq("id", params.id)
    .select()
    .single();
  if (error) return Response.json({ ok: false, error: error.message }, { status: 500 });
  if (!data) return Response.json({ ok: false, error: "الطلب غير موجود" }, { status: 404 });
  return Response.json({ ok: true, order: data });
}
