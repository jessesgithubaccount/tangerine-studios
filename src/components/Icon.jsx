// A tiny reusable icon. You give it the shape ("d") and a size, it draws an SVG.
export default function Icon({ d, size = 18 }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.7"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d={d} />
    </svg>
  );
}

// Shapes used by the three little stat boxes (About + Why sections)
export const STAT_ICONS = [
  'M16 19v-1a4 4 0 00-8 0v1M12 12a3 3 0 100-6 3 3 0 000 6z',
  'M5 19V11M12 19V5M19 19v-7',
  'M12 3a9 9 0 100 18 9 9 0 000-18zM12 8a4 4 0 100 8 4 4 0 000-8z',
];
