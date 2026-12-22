/** Lightweight SVG robot — used in plain view and when WebGL is unavailable. */
export default function StaticRobot() {
  return (
    <div className="flex h-full items-center justify-center">
      <svg viewBox="0 0 200 190" className="h-72 w-72 sm:h-96 sm:w-96" role="img" aria-label="Robot illustration">
        <circle cx="100" cy="14" r="6" fill="#ff4d6d" />
        <rect x="98" y="18" width="4" height="22" fill="#7c8ba3" />
        <rect x="30" y="40" width="140" height="120" rx="18" fill="#0e1522" stroke="#b6ff3b" strokeOpacity="0.5" strokeWidth="2" />
        <rect x="44" y="58" width="112" height="52" rx="10" fill="#04060a" stroke="#8b5cff" strokeOpacity="0.5" />
        <rect x="62" y="72" width="26" height="24" fill="#b6ff3b" />
        <rect x="112" y="72" width="26" height="24" fill="#b6ff3b" />
        {[0, 1, 2, 3, 4, 5, 6].map((i) => (
          <rect key={i} x={56 + i * 14} y="126" width="8" height={i % 2 ? 10 : 16} fill="#b6ff3b" opacity="0.85" />
        ))}
        <rect x="14" y="76" width="12" height="40" rx="4" fill="#8b5cff" opacity="0.7" />
        <rect x="174" y="76" width="12" height="40" rx="4" fill="#8b5cff" opacity="0.7" />
      </svg>
    </div>
  );
}
