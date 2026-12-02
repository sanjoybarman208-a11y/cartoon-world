import { createClient } from "@supabase/supabase-js";
import type { Video } from "./types";

const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
const key = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;
export const supabase = url && key ? createClient(url, key) : null;

const SELECT = "*, categories(name, slug)";

export async function getLatest(limit = 12): Promise<Video[]> {
  if (!supabase) return [];
  const { data } = await supabase.from("videos").select(SELECT).eq("published", true)
    .order("created_at", { ascending: false }).limit(limit);
  return (data as Video[]) ?? [];
}

export async function getTrending(limit = 8): Promise<Video[]> {
  if (!supabase) return [];
  const { data } = await supabase.from("videos").select(SELECT).eq("published", true)
    .order("views", { ascending: false }).limit(limit);
  return (data as Video[]) ?? [];
}

export async function getByCategory(slug: string, limit = 8): Promise<Video[]> {
  if (!supabase) return [];
  const { data } = await supabase.from("videos").select("*, categories!inner(name, slug)")
    .eq("published", true).eq("categories.slug", slug)
    .order("created_at", { ascending: false }).limit(limit);
  return (data as Video[]) ?? [];
}

export async function getAllIds(): Promise<{ id: string; created_at: string }[]> {
  if (!supabase) return [];
  const { data } = await supabase.from("videos").select("id, created_at").eq("published", true);
  return data ?? [];
}
