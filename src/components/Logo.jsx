export default function Logo() {
  return (
    <svg className="logo" viewBox="0 0 64 64" aria-label="Tangerine Studios logo">
      <defs>
        <linearGradient id="og" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#ffa31a" />
          <stop offset="1" stopColor="#ff5a00" />
        </linearGradient>
      </defs>
      <path d="M33 16c0-8 6-12 15-12-1 9-6 13-15 12z" fill="#5cb338" />
      <circle cx="32" cy="39" r="23" fill="url(#og)" />
      <circle cx="32" cy="39" r="14" fill="#111" />
      <circle cx="32" cy="39" r="8" fill="#1d2a2e" />
      <circle cx="28" cy="35" r="2.5" fill="#fff" opacity=".7" />
    </svg>
  );
}
