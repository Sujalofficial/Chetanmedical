export default function MarqueeStrip({
  items = [],
  durationSeconds = 34,
  className = '',
}) {
  const repeated = [...items, ...items];

  return (
    <div
      className={`group relative overflow-hidden border-y border-[#D3E2D8] bg-gradient-to-r from-[#EAF3ED] via-[#F5F9F6] to-[#EAF3ED] py-3.5 ${className}`}
      style={{ '--marquee-duration': `${durationSeconds}s` }}
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-0 left-0 z-10 w-16 bg-gradient-to-r from-[#F5F9F6] to-transparent"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-0 right-0 z-10 w-16 bg-gradient-to-l from-[#F5F9F6] to-transparent"
      />

      <div className="animate-marquee-track items-center gap-4">
        {repeated.map((item, idx) => (
          <div
            key={`${item.label}-${idx}`}
            className="inline-flex shrink-0 items-center gap-2.5 rounded-full border border-[#C6D8CE] bg-white/95 px-4 py-1.5 text-xs font-semibold text-[#0F5132] shadow-xs"
          >
            <span
              aria-hidden="true"
              className="h-2 w-2 rounded-full bg-gradient-to-r from-[#0F5132] to-[#0D9488]"
            />
            <span>{item.label}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

