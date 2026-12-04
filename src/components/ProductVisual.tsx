import type { Product } from "@/data/products";

const ICONS: Record<Product["visual"], string> = {
  phone: "📱",
  iphone: "📱",
  android: "🤖",
  case: "🛡️",
  screen: "✨",
  charger: "🔌",
  headphones: "🎧",
  watch: "⌚",
  powerbank: "🔋",
};

const LABELS: Record<Product["visual"], string> = {
  phone: "موبايل",
  iphone: "آيفون",
  android: "أندرويد",
  case: "جراب",
  screen: "حماية شاشة",
  charger: "شاحن",
  headphones: "سماعات",
  watch: "ساعة ذكية",
  powerbank: "باور بانك",
};

/**
 * بطاقة منتج — لو المنتج له صور مرفوعة بتعرض أول صورة،
 * ولو مفيش صور بتعرض بطاقة أنيقة باسم الموديل (placeholder واضح).
 */
export default function ProductVisual({
  product,
  large = false,
}: {
  product: Product;
  large?: boolean;
}) {
  const firstImage = product.images?.[0];
  if (firstImage) {
    return (
      <div className="relative aspect-[4/3] w-full overflow-hidden rounded-2xl bg-neutral-100">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={firstImage}
          alt={product.name}
          className="h-full w-full object-contain"
          loading={large ? "eager" : "lazy"}
        />
        {product.images && product.images.length > 1 && (
          <span className="absolute bottom-3 left-3 rounded-full bg-black/70 px-2.5 py-1 text-[11px] font-bold text-white">
            {product.images.length} صور
          </span>
        )}
      </div>
    );
  }
  return (
    <div
      className="relative flex aspect-[4/3] w-full flex-col items-center justify-center overflow-hidden rounded-2xl"
      style={{ background: product.gradient }}
      role="img"
      aria-label={`بطاقة توضيحية: ${product.name} — الصورة الحقيقية تُضاف لاحقاً`}
    >
      <span
        className="absolute inset-0 opacity-20"
        style={{
          background:
            "radial-gradient(circle at 30% 20%, rgba(212,175,55,0.55), transparent 55%)",
        }}
        aria-hidden="true"
      />
      <span
        className="relative rounded-full border border-[#D4AF37]/70 bg-black/40 px-3 py-1 text-[10px] font-bold tracking-[0.28em] text-[#D4AF37]"
        style={{ fontSize: large ? "0.75rem" : undefined }}
      >
        AL-HAKAMDAR
      </span>
      <span
        className="relative mt-4 leading-none"
        style={{ fontSize: large ? "4.5rem" : "3rem" }}
        aria-hidden="true"
      >
        {ICONS[product.visual]}
      </span>
      <span className="relative mt-4 max-w-[90%] text-center text-base font-bold leading-snug text-white md:text-lg">
        {product.name}
      </span>
      <span className="relative mt-1 text-[11px] font-medium tracking-[0.28em] text-white/70">
        {LABELS[product.visual]} · {product.condition}
      </span>
      <span className="absolute bottom-3 left-0 right-0 text-center text-[10px] font-medium tracking-[0.2em] text-white/50">
        صورة المنتج الحقيقية تُضاف قريباً
      </span>
    </div>
  );
}
