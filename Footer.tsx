import Logo from "./Logo";
export default function Footer() {
  return (
    <footer className="mt-10 border-t-4 border-ink bg-ink text-white">
      <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-3 px-4 py-8 sm:flex-row">
        <span className="rounded-xl bg-white px-3 py-2"><Logo size={32} /></span>
        <p className="text-sm text-white/70">© {new Date().getFullYear()} Cartoon World. Bengali · Hindi · English</p>
      </div>
    </footer>
  );
}
