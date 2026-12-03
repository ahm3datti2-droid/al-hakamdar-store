import type { MetadataRoute } from "next";
import { getStoreData } from "@/lib/store";
import { SITE_URL } from "@/lib/whatsapp";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const { categories, products } = await getStoreData();
  const staticPages = ["", "/maintenance", "/offers", "/search"].map((path) => ({
    url: `${SITE_URL}${path}`,
    lastModified: new Date(),
    changeFrequency: "weekly" as const,
    priority: path === "" ? 1 : 0.8,
  }));

  const categoryPages = categories.map((c) => ({
    url: `${SITE_URL}${c.href}`,
    lastModified: new Date(),
    changeFrequency: "weekly" as const,
    priority: 0.8,
  }));

  const productPages = products.map((p) => ({
    url: `${SITE_URL}/product/${p.id}`,
    lastModified: new Date(),
    changeFrequency: "weekly" as const,
    priority: 0.7,
  }));

  return [...staticPages, ...categoryPages, ...productPages];
}
