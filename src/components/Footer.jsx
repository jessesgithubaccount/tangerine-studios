import { SITE } from '../data/site.js';
import { wa } from '../utils.js';
import Socials from './Socials.jsx';

const EXPLORE = [
  ['home', 'Home'],
  ['about', 'About us'],
  ['gallery', 'Gallery'],
  ['contact', 'Contact'],
];

export default function Footer({ onPickTab }) {
  const credit = (
    <a href={SITE.credit.href} target="_blank" rel="noopener noreferrer">
      {SITE.credit.text}
    </a>
  );

  return (
    <footer className="foot">
      <div className="foot-top">
        <div className="foot-info">
          <p className="tagline">Your Vision. Our Creativity. Unforgettable Results.</p>
          <p className="foot-block">
            {SITE.name}
            <br />
            <a href={`mailto:${SITE.email}`}>{SITE.email}</a>
            <br />
            <a href={wa('Hello!')} target="_blank" rel="noopener">
              {SITE.whatsappShown}
            </a>
          </p>
        </div>

        <nav className="foot-col" aria-label="Explore">
          <h4>Explore</h4>
          {EXPLORE.map(([id, label]) => (
            <a key={id} href={`#${id}`}>
              {label}
            </a>
          ))}
        </nav>

        <nav className="foot-col" aria-label="Services">
          <h4>Services</h4>
          {Object.keys(SITE.packages).map((k) => (
            <a key={k} href="#packages" data-k={k} onClick={() => onPickTab(k)}>
              {SITE.packages[k].tab}
            </a>
          ))}
          <a href="#contact">Get a quote</a>
        </nav>

        <div className="foot-col soc">
          <h4>Social Media</h4>
          <Socials dark />
        </div>

        <nav className="foot-col legalcol" aria-label="Legal documents">
          <h4>Legal documents</h4>
          <a href="privacy.html">Privacy Policy</a>
          <a href="terms.html">Terms of Service</a>
        </nav>
      </div>

      <div className="foot-bottom">
        <nav className="foot-legal" aria-label="Legal documents">
          <h4>Legal documents</h4>
          <div className="legal-links">
            <a href="privacy.html">Privacy Policy</a>
            <a href="terms.html">Terms of Service</a>
          </div>
        </nav>
        <p>
          © {new Date().getFullYear()} {SITE.name}. All rights reserved.
        </p>
        <p>Powered by {credit}</p>
      </div>
    </footer>
  );
}
