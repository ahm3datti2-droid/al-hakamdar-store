import { NextRequest } from "next/server";
import { requireAdmin, adminErrorResponse, getAdminSupabase } from "@/lib/supabase-server";
import { isNonEmptyString } from "@/lib/validate";

export const dynamic = "force-dynamic";

/** تعديل اسم ماركة */
export async function PUT(req: NextRequest, { params }: { params: { id: string } }) {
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
  if (!isNonEmptyString(b.name, 60)) {
    return Response.json({ ok: false, error: "اسم الماركة مطلوب (حتى 60 حرف)" }, { status: 400 });
  }
  const { data, error } = await db
    .from("brands")
    .update({ name: (b.name as string).trim() })
    .eq("id", params.id)
    .select()
    .single();
  if (error) return Response.json({ ok: false, error: error.message }, { status: 500 });
  if (!data) return Response.json({ ok: false, error: "الماركة غير موجودة" }, { status: 404 });
  return Response.json({ ok: true, brand: data });
}

/** حذف ماركة — المنتجات المربوطة بها بيبقى brand_id بتاعها null */
export async function DELETE(_req: NextRequest, { params }: { params: { id: string } }) {
  const check = await requireAdmin();
  if (!check.ok) return adminErrorResponse(check);
  const db = getAdminSupabase();
  if (!db) return Response.json({ ok: false, error: "Supabase غير مُعد" }, { status: 503 });

  const { error } = await db.from("brands").delete().eq("id", params.id);
  if (error) return Response.json({ ok: false, error: error.message }, { status: 500 });
  return Response.json({ ok: true });
}
