import Link from "next/link";
import type { Video } from "@/lib/types";
import VideoCard from "./VideoCard";

export default function Section({ title, videos, href }: { title: string; videos: Video[]; href?: string }) {
  return (
    <section className="mx-auto max-w-7xl px-4 py-6">
      <div className="mb-4 flex items-end justify-between">
        <h2 className="font-display text-3xl font-extrabold">{title}</h2>
        {href && <Link href={href} className="font-bold text-sky hover:underline">See all</Link>}
      </div>
      {videos.length === 0 ? (
        <p className="rounded-2xl border-2 border-dashed border-ink/30 p-6 text-ink/60">
          No videos yet. Upload your first cartoon from the admin dashboard.
        </p>
      ) : (
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {videos.map((v) => <VideoCard key={v.id} video={v} />)}
        </div>
      )}
    </section>
  );
}
