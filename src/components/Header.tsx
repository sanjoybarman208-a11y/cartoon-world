

import Link from "next/link";
import Logo from "./Logo";

const nav = [
  ["Bengali", "/category/bengali"],
  ["Hindi", "/category/hindi"],
  ["English", "/category/english"],
  ["Kids Stories", "/category/kids-stories"],
  ["Moral Stories", "/category/moral-stories"],
  ["Funny", "/category/funny"],
  ["2D & 3D", "/category/2d-3d"],
];

export default function Header() {
  return (
    <header className="sticky top-0 z-40 border-b-4 border-ink bg-white">
      <div className="mx-auto flex max-w-7xl items-center gap-4 px-4 py-3">
        <Link href="/" aria-label="Cartoon World home">
          <Logo />
        </Link>

        <form action="/search" className="ml-auto flex w-full max-w-md overflow-hidden rounded-full border-2 border-ink bg-paper">
          <input
            name="q"
            type="search"
            placeholder="Search cartoons..."
            aria-label="Search cartoons"
            className="w-full bg-transparent px-4 py-2 outline-none"
          />
          <button className="bg-sun px-5 font-bold text-ink hover:bg-coral hover:text-white">
            Search
          </button>
        </form>

        <Link
          href="/login"
          className="shrink-0 rounded-full border-2 border-ink bg-sun px-5 py-2 font-bold text-ink hover:bg-coral hover:text-white"
        >
          Login
        </Link>
      </div>

      <nav aria-label="Categories" className="border-t-2 border-ink/10">
        <ul className="mx-auto flex max-w-7xl gap-2 overflow-x-auto px-4 py-2">
          {nav.map(([label, href]) => (
            <li key={href} className="shrink-0">
              <Link
                href={href}
                className="block rounded-full bg-paper px-4 py-1.5 text-sm font-bold hover:bg-sky hover:text-white"
              >
                {label}
              </Link>
            </li>
          ))}
        </ul>
      </nav>
    </header>
  );
}
