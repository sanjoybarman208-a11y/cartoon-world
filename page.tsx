import Link from "next/link";
import Section from "@/components/Section";
import { getByCategory, getLatest, getTrending } from "@/lib/supabase";

export const revalidate = 60;

export default async function Home() {
  const [latest, trending, bn, hi, en, kids, moral, funny, anim] = await Promise.all([
    getLatest(8), getTrending(4), getByCategory("bengali", 4), getByCategory("hindi", 4),
    getByCategory("english", 4), getByCategory("kids-stories", 4), getByCategory("moral-stories", 4),
    getByCategory("funny", 4), getByCategory("2d-3d", 4),
  ]);

  return (
    <main>
      <section className="border-b-4 border-ink bg-sun">
        <div className="mx-auto grid max-w-7xl items-center gap-6 px-4 py-12 md:grid-cols-2">
          <div>
            <h1 className="font-display text-5xl font-extrabold leading-tight md:text-6xl">
              গল্প, হাসি আর মজার কার্টুন <br />
              <span className="text-white [text-shadow:3px_3px_0_#1B1F4B]">সব এক জায়গায়!</span>
            </h1>
            <p className="mt-4 max-w-lg text-lg font-semibold">
              Bengali, Hindi and English cartoons — kids stories, moral stories and funny animation, free to watch.
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              <Link href="/category/bengali" className="rounded-full border-2 border-ink bg-white px-6 py-3 font-bold shadow-[3px_3px_0_#1B1F4B] hover:bg-coral hover:text-white">বাংলা</Link>
              <Link href="/category/hindi" className="rounded-full border-2 border-ink bg-white px-6 py-3 font-bold shadow-[3px_3px_0_#1B1F4B] hover:bg-coral hover:text-white">हिन्दी</Link>
              <Link href="/category/english" className="rounded-full border-2 border-ink bg-white px-6 py-3 font-bold shadow-[3px_3px_0_#1B1F4B] hover:bg-coral hover:text-white">English</Link>
            </div>
          </div>
          <div className="flex justify-center" aria-hidden="true">
            <svg viewBox="0 0 200 200" className="w-64 md:w-80">
              <rect x="20" y="40" width="160" height="110" rx="18" fill="#3FA9FF" stroke="#1B1F4B" strokeWidth="5" />
              <path d="M85 70v50l45-25z" fill="#fff" stroke="#1B1F4B" strokeWidth="5" strokeLinejoin="round" />
              <rect x="70" y="160" width="60" height="10" rx="5" fill="#1B1F4B" />
              <circle cx="165" cy="45" r="14" fill="#FF5D5D" stroke="#1B1F4B" strokeWidth="5" />
            </svg>
          </div>
        </div>
      </section>

      <Section title="Latest Videos" videos={latest} />
      <Section title="Trending Now" videos={trending} />
      <Section title="Bengali Cartoons" videos={bn} href="/category/bengali" />
      <Section title="Hindi Cartoons" videos={hi} href="/category/hindi" />
      <Section title="English Cartoons" videos={en} href="/category/english" />
      <Section title="Kids Stories" videos={kids} href="/category/kids-stories" />
      <Section title="Moral Stories" videos={moral} href="/category/moral-stories" />
      <Section title="Funny Cartoons" videos={funny} href="/category/funny" />
      <Section title="2D & 3D Animation" videos={anim} href="/category/2d-3d" />
    </main>
  );
}
