import { SITE } from '../data/site.js';
import { wa } from '../utils.js';

// Row of social icons. "dark" = shown on a dark background (white TikTok icon).
export default function Socials({ dark = false }) {
  const links = [
    ['instagram', SITE.social.instagram],
    ['tiktok', SITE.social.tiktok],
    ['facebook', SITE.social.facebook],
    ['whatsapp', wa('Hello! I found your website.')],
  ];
  const img = SITE.socialImages;

  return (
    <div className={'socials' + (dark ? ' on-dark' : '')}>
      {links.map(([name, href]) => (
        <a
          key={name}
          className={name}
          href={href}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={name}
        >
          <img
            src={dark && name === 'tiktok' ? img.tiktokLight : img[name]}
            alt=""
            width="18"
            height="18"
          />
        </a>
      ))}
    </div>
  );
}
