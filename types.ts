export type Category = { id: number; slug: string; name: string };
export type Video = {
  id: string; title: string; description: string | null; category_id: number | null;
  language: string | null; video_url: string; thumbnail_url: string | null;
  views: number; created_at: string; categories?: { name: string; slug: string } | null;
};
