import type { MetadataRoute } from "next";
import { bags } from "@/lib/bags";
import { SITE_URL } from "@/lib/site";

/** The public pages. The Direct Channel's shop pages join when it launches (ADR-0002, ADR-0003). */
export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: `${SITE_URL}/`, images: [`${SITE_URL}/MainC.jpg`, `${SITE_URL}/ambar-front.jpg`] },
    ...bags.map((bag) => ({ url: `${SITE_URL}/bags/${bag.slug}`, images: [`${SITE_URL}${bag.image.src}`] })),
    { url: `${SITE_URL}/artisan`, images: [`${SITE_URL}/angelica-portrait.jpg`, `${SITE_URL}/hands-ambar.jpg`] },
  ];
}
