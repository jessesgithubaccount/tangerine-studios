import { useEffect, useState } from 'react';

// The round "back to top" button that appears near the bottom of the page.
export default function ToTop() {
  const [show, setShow] = useState(false);

  useEffect(() => {
    const check = () =>
      setShow(window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 400);
    window.addEventListener('scroll', check, { passive: true });
    window.addEventListener('resize', check);
    check();
    return () => {
      window.removeEventListener('scroll', check);
      window.removeEventListener('resize', check);
    };
  }, []);

  return (
    <button
      className={'totop' + (show ? ' show' : '')}
      type="button"
      aria-label="Back to top"
      onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
    >
      <svg
        width="22"
        height="22"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2.2"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
      >
        <path d="M12 19V5M6 11l6-6 6 6" />
      </svg>
    </button>
  );
}
