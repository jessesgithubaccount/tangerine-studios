import { SITE } from '../data/site.js';
import Navbar from './Navbar.jsx';

const CHIPS = [
  ['Social Media & Event Coverage', 'social'],
  ['Photography & Videography', 'photo'],
  ['Music & Performance', 'music'],
];

// onPickTab is a function handed down from App so the chips can switch the Services tab.
export default function Hero({ onPickTab }) {
  const style = SITE.heroImage
    ? {
        backgroundImage: `linear-gradient(180deg,rgba(0,0,0,.35),rgba(0,0,0,.2) 40%,rgba(0,0,0,.75)),url(${SITE.heroImage})`,
      }
    : undefined;

  return (
    <header className="hero" id="home" style={style}>
      <Navbar />
      <div className="hero-in">
        <h1>
          {SITE.name.split(' ').map((word) => (
            <span key={word}>{word}</span>
          ))}
        </h1>
        <p className="role">{SITE.role.split(' · ')[0]}</p>
        <div className="chips">
          {CHIPS.map(([label, key]) => (
            <a key={key} className="chip" href="#packages" data-k={key} onClick={() => onPickTab(key)}>
              {label}
            </a>
          ))}
        </div>
        <div className="hero-act">
          <a className="btn solid learn" href="#packages">
            Our services
          </a>
        </div>
      </div>
    </header>
  );
}
