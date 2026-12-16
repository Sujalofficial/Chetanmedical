export function AnimatedSyringeGraphic({ className = '' }) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 120 140"
      className={className}
      fill="none"
    >
      <g transform="rotate(24 60 70)">
        <g className="animate-syringe-plunge">
          <rect x="48" y="10" width="24" height="5" rx="2.5" fill="#0F5132" />
          <rect x="57" y="15" width="6" height="28" rx="2" fill="#3B7A57" />
          <rect x="46" y="42" width="28" height="6" rx="2" fill="#0F5132" />
        </g>

        <rect
          x="43"
          y="36"
          width="34"
          height="58"
          rx="5"
          fill="#FFFFFF"
          fillOpacity="0.86"
          stroke="#0F5132"
          strokeWidth="2"
        />

        <rect
          x="46"
          y="58"
          width="28"
          height="33"
          rx="3"
          fill="#2D936C"
          fillOpacity="0.32"
          className="animate-liquid-level"
        />

        <path
          d="M46 48h9M46 57h6M46 66h9M46 75h6M46 84h9"
          stroke="#0F5132"
          strokeWidth="1.6"
          strokeLinecap="round"
          strokeOpacity="0.7"
        />

        <rect x="54" y="94" width="12" height="8" rx="2" fill="#0F5132" />
        <line
          x1="60"
          y1="102"
          x2="60"
          y2="124"
          stroke="#0F5132"
          strokeWidth="2"
          strokeLinecap="round"
        />

        <path
          d="M60 125c0 0-4.5 5.2-4.5 8a4.5 4.5 0 0 0 9 0c0-2.8-4.5-8-4.5-8z"
          fill="#157347"
          className="animate-drop-pulse"
        />
      </g>
    </svg>
  );
}

export function DualToneCapsuleSvg({ className = '' }) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 96 48"
      className={className}
      fill="none"
    >
      <g transform="rotate(-18 48 24)">
        <rect
          x="10"
          y="10"
          width="76"
          height="28"
          rx="14"
          fill="#FFFFFF"
          stroke="#0F5132"
          strokeWidth="2"
        />
        <path d="M48 10h24a14 14 0 0 1 0 28H48V10z" fill="#157347" />
        <path
          d="M22 16h20"
          stroke="#C6DFD1"
          strokeWidth="2.5"
          strokeLinecap="round"
        />
        <path
          d="M54 16h16"
          stroke="#6ED3A5"
          strokeWidth="2.5"
          strokeLinecap="round"
          strokeOpacity="0.65"
        />
      </g>
    </svg>
  );
}

export function ScoredTabletSvg({ className = '' }) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 64 64"
      className={className}
      fill="none"
    >
      <circle
        cx="32"
        cy="32"
        r="24"
        fill="#FFFFFF"
        stroke="#0F5132"
        strokeWidth="2"
      />
      <circle
        cx="32"
        cy="32"
        r="19"
        fill="#EAF3ED"
        stroke="#9EC6B0"
        strokeWidth="1.2"
      />
      <line
        x1="18"
        y1="32"
        x2="46"
        y2="32"
        stroke="#0F5132"
        strokeWidth="2"
        strokeLinecap="round"
        strokeOpacity="0.65"
      />
    </svg>
  );
}

export function HeroMedicalBackdrop() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 overflow-hidden"
    >
      <div
        className="absolute inset-0 opacity-[0.35]"
        style={{
          backgroundImage: 'radial-gradient(#9EC6B0 1px, transparent 1px)',
          backgroundSize: '26px 26px',
        }}
      />

      <div className="absolute -top-28 right-8 h-96 w-96 rounded-full bg-[#D9EDE1]/60 blur-3xl" />
      <div className="absolute -bottom-24 -left-16 h-80 w-80 rounded-full bg-[#E3F1E8]/70 blur-3xl" />

      <div className="animate-float-slow absolute top-10 right-[6%] hidden opacity-55 lg:block">
        <DualToneCapsuleSvg className="h-14 w-24" />
      </div>

      <div className="animate-tablet-spin absolute bottom-10 left-[3%] hidden opacity-45 xl:block">
        <ScoredTabletSvg className="h-12 w-12" />
      </div>

      <div className="animate-float-reverse absolute right-[2%] bottom-8 hidden opacity-45 xl:block">
        <AnimatedSyringeGraphic className="h-28 w-24" />
      </div>
    </div>
  );
}

export function ClinicalPulseLine({ className = '' }) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 320 36"
      className={className}
      fill="none"
    >
      <path
        d="M0 18h72l12-10 12 20 14-24 14 28 10-14h186"
        stroke="#157347"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeOpacity="0.25"
      />
      <path
        d="M0 18h72l12-10 12 20 14-24 14 28 10-14h186"
        stroke="#0F5132"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        className="animate-ecg-trace"
      />
    </svg>
  );
}
