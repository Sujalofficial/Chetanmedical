export function AnimatedGradientText({ children, className = '' }) {
  return (
    <span
      className={`animate-gradient-text inline-block bg-gradient-to-r from-[#0B3D26] via-[#0D9488] via-45% to-[#157347] bg-clip-text text-transparent ${className}`}
    >
      {children}
    </span>
  );
}

export function ShimmerBadge({ children, className = '' }) {
  return (
    <div
      className={`relative inline-flex items-center gap-2 overflow-hidden rounded-full border border-[#BBD6C6] bg-white/95 px-4 py-1.5 text-xs font-semibold text-[#0F5132] shadow-xs backdrop-blur-xs ${className}`}
    >
      <span
        aria-hidden="true"
        className="animate-shimmer-sweep pointer-events-none absolute inset-y-0 left-0 w-1/3 -skew-x-12 bg-gradient-to-r from-transparent via-[#34D399]/30 to-transparent"
      />
      <span
        aria-hidden="true"
        className="relative h-2 w-2 rounded-full bg-gradient-to-r from-[#157347] to-[#0D9488]"
      />
      <span className="relative">{children}</span>
    </div>
  );
}

