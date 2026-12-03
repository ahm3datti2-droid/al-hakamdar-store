import { NextRequest } from "next/server";
import { requireAdmin, adminErrorResponse, getAdminSupabase } from "@/lib/supabase-server";
import { slugify, isNonEmptyString } from "@/lib/validate";

export const dynamic = "force-dynamic";

export async function GET() {
  const check = await requireAdmin();
  if (!check.ok) return adminErrorResponse(check);
  const db = getAdminSupabase();
  if (!db) return Response.json({ ok: false, error: "Supabase غير مُعد" }, { status: 503 });
  const { data, error } = await db.from("categories").select("*").order("sort_order", { ascending: true });
  if (error) return Response.json({ ok: false, error: error.message }, { status: 500 });
  return Response.json({ ok: true, categories: data });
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
    return Response.json({ ok: false, error: "اسم القسم مطلوب (حتى 60 حرف)" }, { status: 400 });
  }
  const slug =
    typeof b.slug === "string" && b.slug.trim()
      ? slugify(b.slug)
      : slugify(b.name as string);
  if (!slug) return Response.json({ ok: false, error: "تعذّر إنشاء رابط للقسم — اكتب slug بالإنجليزي" }, { status: 400 });

  const { data, error } = await db
    .from("categories")
    .insert({
      slug,
      name: (b.name as string).trim(),
      tagline: typeof b.tagline === "string" ? b.tagline.trim().slice(0, 120) : "",
      icon: typeof b.icon === "string" && b.icon.trim() ? b.icon.trim().slice(0, 8) : "📱",
      href: `/category/${slug}`,
      sort_order: typeof b.sort_order === "number" ? Math.floor(b.sort_order) : 99,
    })
    .select()
    .single();
  if (error) {
    if (error.code === "23505") {
      return Response.json({ ok: false, error: "يوجد قسم بنفس الرابط (slug) بالفعل" }, { status: 400 });
    }
    return Response.json({ ok: false, error: error.message }, { status: 500 });
  }
  return Response.json({ ok: true, category: data }, { status: 201 });
}
