import type { Metadata } from "next";
import { Cairo } from "next/font/google";
import "./globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import StoreChrome from "@/components/StoreChrome";
import { SITE_URL } from "@/lib/whatsapp";

const cairo = Cairo({
  subsets: ["arabic", "latin"],
  weight: ["400", "600", "700", "800", "900"],
  display: "swap",
  variable: "--font-cairo",
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "الحكمدار ستور | موبايلات جديدة ومستعملة وصيانة وإكسسوارات",
    template: "%s | الحكمدار ستور",
  },
  description:
    "الحكمدار ستور — AL-HAKAMDAR STORE: موبايلات جديدة ومستعملة مفحوصة، أندرويد وآيفون، إكسسوارات أصلية وصيانة احترافية. السعر عبر واتساب 01022064634.",
  keywords: [
    "الحكمدار ستور",
    "AL-HAKAMDAR STORE",
    "موبايلات جديدة",
    "موبايلات مستعملة",
    "آيفون",
    "أندرويد",
    "إكسسوارات موبايل",
    "صيانة موبايلات",
  ],
  openGraph: {
    type: "website",
    locale: "ar_EG",
    url: SITE_URL,
    siteName: "الحكمدار ستور — AL-HAKAMDAR STORE",
    title: "الحكمدار ستور | موبايلات جديدة ومستعملة وصيانة",
    description:
      "موبايلات جديدة ومستعملة مفحوصة، أندرويد وآيفون، إكسسوارات وصيانة. السعر عبر واتساب.",
    images: [{ url: "/logo.jpg", width: 1024, height: 1024, alt: "الحكمدار ستور" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "الحكمدار ستور | موبايلات جديدة ومستعملة وصيانة",
    description: "موبايلات جديدة ومستعملة مفحوصة — السعر عبر واتساب 01022064634.",
    images: ["/logo.jpg"],
  },
  icons: { icon: "/logo.jpg", apple: "/logo.jpg" },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="ar" dir="rtl">
      <body className={`${cairo.className} bg-[#faf8f2] text-neutral-900 antialiased`}>
        <StoreChrome header={<Header />} footer={<Footer />}>{children}</StoreChrome>
      </body>
    </html>
  );
}
