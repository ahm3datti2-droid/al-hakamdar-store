import { NextRequest } from "next/server";
import { requireAdmin, adminErrorResponse, getAdminSupabase } from "@/lib/supabase-server";
import { slugify, isNonEmptyString } from "@/lib/validate";

export const dynamic = "force-dynamic";

export async function GET() {
  const check = await requireAdmin();
  if (!check.ok) return adminErrorResponse(check);
  const db = getAdminSupabase();
  if (!db) return Response.json({ ok: false, error: "Supabase غير مُعد" }, { status: 503 });
  const { data, error } = await db.from("brands").select("*").order("name", { ascending: true });
  if (error) return Response.json({ ok: false, error: error.message }, { status: 500 });
  return Response.json({ ok: true, brands: data });
}

export async function POST(req: NextRequest) {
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
  const id =
    typeof b.id === "string" && b.id.trim() ? slugify(b.id) : slugify(b.name as string);
  if (!id) return Response.json({ ok: false, error: "تعذّر إنشاء معرّف للماركة — اكتب id بالإنجليزي" }, { status: 400 });

  const { data, error } = await db
    .from("brands")
    .insert({ id, name: (b.name as string).trim() })
    .select()
    .single();
  if (error) {
    if (error.code === "23505") {
      return Response.json({ ok: false, error: "يوجد ماركة بنفس المعرّف بالفعل" }, { status: 400 });
    }
    return Response.json({ ok: false, error: error.message }, { status: 500 });
  }
  return Response.json({ ok: true, brand: data }, { status: 201 });
}
