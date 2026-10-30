import { useEffect, useRef, useState } from 'react';

const TEXT = {
  down: 'Tired of scrolling? Click to get to the next section.',
  up: 'Tired of scrolling? Click to get back to the top of the photos.',
};

// A floating arrow shown while you are inside the gallery. It jumps past (or back to the top of) the photos.
export default function SkipPhotos() {
  const [visible, setVisible] = useState(false);
  const [dir, setDir] = useState('down');
  const [tipOn, setTipOn] = useState(false);
  // "memory" that should NOT cause a redraw when it changes lives in a ref.
  const mem = useRef({ last: 0, dir: 'down', lastFlash: 0, wasHidden: true, timer: null });

  useEffect(() => {
    const gallery = document.getElementById('gallery');
    const packages = document.getElementById('packages');
    if (!gallery || !packages) return;
    const m = mem.current;
    m.last = window.scrollY;

    const flash = () => {
      m.lastFlash = Date.now();
      setTipOn(true);
      clearTimeout(m.timer);
      m.timer = setTimeout(() => setTipOn(false), 3500);
    };

    const update = () => {
      const y = window.scrollY;
      let changed = false;
      if (m.dir === 'down') {
        if (y > m.last) m.last = y;
        else if (m.last - y > 30) {
          m.dir = 'up';
          m.last = y;
          changed = true;
        }
      } else if (y < m.last) m.last = y;
      else if (y - m.last > 30) {
        m.dir = 'down';
        m.last = y;
        changed = true;
      }

      const r = gallery.getBoundingClientRect();
      const h = window.innerHeight;
      const show = r.top < h * 0.3 && r.bottom > h * 0.7;
      const was = m.wasHidden;
      m.wasHidden = !show;
      setVisible(show);
      if (!show) {
        setTipOn(false);
        return;
      }
      setDir(m.dir);
      if ((was || changed) && Date.now() - m.lastFlash > 6000) flash();
    };

    window.addEventListener('scroll', update, { passive: true });
    window.addEventListener('resize', update);
    update();
    return () => {
      window.removeEventListener('scroll', update);
      window.removeEventListener('resize', update);
      clearTimeout(m.timer);
    };
  }, []);

  function go() {
    const reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const target = document.getElementById(dir === 'down' ? 'packages' : 'gallery');
    target.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth', block: 'start' });
  }

  return (
    <button
      type="button"
      className={'skipph' + (tipOn ? ' tip-on' : '')}
      hidden={!visible}
      aria-label={dir === 'down' ? 'Skip photos' : 'Back to top of photos'}
      onClick={go}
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
        <path d={dir === 'down' ? 'M12 5v14M6 13l6 6 6-6' : 'M12 19V5M6 11l6-6 6 6'} />
      </svg>
      <span className="tip" aria-hidden="true">
        {TEXT[dir]}
      </span>
    </button>
  );
}
