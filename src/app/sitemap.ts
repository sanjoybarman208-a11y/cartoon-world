import type { MetadataRoute } from "next";
import { getAllIds } from "@/lib/supabase";
export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const site = process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000";
  const videos = await getAllIds();
  return [
    { url: site, lastModified: new Date() },
    ...videos.map((v) => ({ url: `${site}/watch/${v.id}`, lastModified: new Date(v.created_at) })),
  ];
}
