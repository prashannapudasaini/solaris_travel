/**
 * Signature brand motif: thin horizon wave divider or small rising sun-and-wave mark.
 */
export function HorizonDivider({ className = '' }) {
  return (
    <div className={`w-full overflow-hidden leading-none ${className}`} aria-hidden="true">
      <svg
        className="w-full h-4 text-sea-blue/25"
        viewBox="0 0 1200 20"
        fill="none"
        preserveAspectRatio="none"
      >
        <path
          d="M0 12C180 4 360 18 560 10C760 2 980 17 1200 8"
          stroke="currentColor"
          strokeWidth="1.25"
        />
      </svg>
    </div>
  );
}

export function HorizonMark({ className = '', showSun = true }) {
  return (
    <svg
      width="56"
      height="28"
      viewBox="0 0 56 28"
      fill="none"
      className={className}
      aria-hidden="true"
    >
      {showSun && <path d="M18 16a10 10 0 0 1 20 0H18Z" fill="#FAB91C" />}
      <path
        d="M4 20C14 16 24 18 32 20C40 22 48 21 53 17"
        stroke="#2B79BA"
        strokeWidth="2"
        strokeLinecap="round"
      />
      <path
        d="M9 25C18 22 27 23 34 25C41 26 47 26 51 23"
        stroke="#4BA3D6"
        strokeWidth="1.75"
        strokeLinecap="round"
      />
    </svg>
  );
}
