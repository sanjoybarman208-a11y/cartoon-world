import Link from "next/link";
import type { Video } from "@/lib/types";

export default function VideoCard({ video }: { video: Video }) {
  return (
    <Link href={`/watch/${video.id}`} className="group block overflow-hidden rounded-2xl border-2 border-ink bg-white transition hover:-translate-y-1 hover:shadow-[4px_4px_0_#1B1F4B]">
      <div className="relative aspect-video bg-sky/20">
        {video.thumbnail_url && (
          // eslint-disable-next-line @next/next/no-img-element
          <img src={video.thumbnail_url} alt={video.title} loading="lazy" className="h-full w-full object-cover" />
        )}
        <span className="absolute bottom-2 right-2 rounded-full bg-ink/80 px-2 py-0.5 text-xs font-bold text-white">▶ Play</span>
      </div>
      <div className="p-3">
        <h3 className="line-clamp-2 font-display text-lg font-bold leading-snug">{video.title}</h3>
        <p className="mt-1 text-sm text-ink/60">{video.categories?.name ?? "Cartoon"} · {video.views} views</p>
      </div>
    </Link>
  );
}
