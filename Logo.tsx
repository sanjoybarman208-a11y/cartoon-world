export default function Logo({ size = 40 }: { size?: number }) {
  return (
    <span className="inline-flex items-center gap-2">
      <svg width={size} height={size} viewBox="0 0 48 48" aria-hidden="true">
        <circle cx="24" cy="24" r="22" fill="#FFC933" stroke="#1B1F4B" strokeWidth="3" />
        <path d="M19 15v18l15-9z" fill="#FF5D5D" stroke="#1B1F4B" strokeWidth="3" strokeLinejoin="round" />
      </svg>
      <span className="font-display text-2xl font-extrabold leading-none text-ink">
        Cartoon <span className="text-coral">World</span>
      </span>
    </span>
  );
}
