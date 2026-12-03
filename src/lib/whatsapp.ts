export const WHATSAPP_NUMBER = "01022064634";
export const WHATSAPP_INTL = "201022064634";

/** الدومين الرسمي — أحمد هيشتريه: www.alhakamdar.store */
export const SITE_URL = "https://www.alhakamdar.store";

/** Prefilled WhatsApp order message — no prices on site, price is asked on WhatsApp. */
export function whatsappOrderUrl(productName: string): string {
  const lines = [
    "أهلاً الحكمدار ستور،",
    `عايز أطلب: ${productName}`,
    "ممكن السعر وتأكيد التوفر؟",
  ];
  return `https://wa.me/${WHATSAPP_INTL}?text=${encodeURIComponent(
    lines.join("\n")
  )}`;
}

export function whatsappGeneralUrl(message?: string): string {
  const text = message ?? "أهلاً الحكمدار ستور، عايز أسأل عن الموبايلات المتاحة.";
  return `https://wa.me/${WHATSAPP_INTL}?text=${encodeURIComponent(text)}`;
}

export function whatsappMaintenanceUrl(device: string, issue: string): string {
  const lines = [
    "أهلاً الحكمدار ستور،",
    "عايز أصلّح موبايلي:",
    `نوع الجهاز: ${device || "—"}`,
    `العطل: ${issue || "—"}`,
    "ممكن التكلفة والوقت المتوقع؟",
  ];
  return `https://wa.me/${WHATSAPP_INTL}?text=${encodeURIComponent(
    lines.join("\n")
  )}`;
}
