import { useEffect, useState } from 'react';
import { SITE } from '../data/site.js';
import Logo from './Logo.jsx';

const LINKS = [
  ['home', 'Home'],
  ['about', 'About us'],
  ['gallery', 'Gallery'],
  ['packages', 'Services'],
];

export default function Navbar() {
  // "open" remembers whether the mobile menu is showing. When it changes, React redraws.
  const [open, setOpen] = useState(false);

  // Lock page scrolling while the menu is open.
  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [open]);

  // Close with the Escape key, or when the window grows to desktop size.
  useEffect(() => {
    const onKey = (e) => e.key === 'Escape' && setOpen(false);
    const onResize = () => window.innerWidth > 800 && setOpen(false);
    document.addEventListener('keydown', onKey);
    window.addEventListener('resize', onResize);
    return () => {
      document.removeEventListener('keydown', onKey);
      window.removeEventListener('resize', onResize);
    };
  }, []);

  return (
    <nav className="topnav" aria-label="Main">
      <a className="brand" href="#home" aria-label="Home">
        <Logo />
      </a>

      <button
        className={'burger' + (open ? ' open' : '')}
        type="button"
        aria-label={open ? 'Close menu' : 'Open menu'}
        aria-expanded={open}
        aria-controls="navpanel"
        onClick={() => setOpen(!open)}
      >
        <span></span>
        <span></span>
        <span></span>
      </button>

      <div className={'navscrim' + (open ? ' open' : '')} onClick={() => setOpen(false)}></div>

      <div
        className={'navpanel' + (open ? ' open' : '')}
        id="navpanel"
        onClick={(e) => e.target.closest('a') && setOpen(false)}
      >
        <div className="navlinks">
          {LINKS.map(([id, label]) => (
            <a key={id} href={`#${id}`}>
              {label}
            </a>
          ))}
        </div>
        <a className="navbtn" href="#contact">
          Contact us
        </a>
        <p className="navcredit">
          Powered by{' '}
          <a href={SITE.credit.href} target="_blank" rel="noopener noreferrer">
            {SITE.credit.text}
          </a>
        </p>
      </div>
    </nav>
  );
}
