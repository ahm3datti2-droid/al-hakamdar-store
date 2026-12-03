/**
 * Supabase — عميل المتصفح (لصفحة تسجيل دخول الأدمن فقط).
 * يستخدم الـ anon key العلني فقط — مفيش أي سر هنا.
 * لو متغيرات البيئة مش موجودة، الدوال دي بترجع null
 * والصفحات بتشتغل بالبيانات الثابتة (fallback).
 */
import { createBrowserClient } from "@supabase/ssr";

export const ADMIN_EMAIL = "abwyadh209@gmail.com";

export function isSupabaseConfigured(): boolean {
  return Boolean(
    process.env.NEXT_PUBLIC_SUPABASE_URL &&
      process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY
  );
}

export function getBrowserSupabase() {
  if (!isSupabaseConfigured()) return null;
  return createBrowserClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!
  );
}
