import { useState } from 'react';
import { SITE } from '../data/site.js';

// --- Layout helpers: decide how wide each photo tile is (12-column grid) ---
const SP = [4, 5, 3, 3, 4, 5, 5, 3, 4];
function spanFor(i, n) {
  const r = Math.floor(i / 3);
  const k = i % 3;
  const left = n - r * 3;
  if (left >= 3) return SP[(r % 3) * 3 + k];
  if (left === 2) return k ? 5 : 7;
  return 12;
}
function wideFor(i, n) {
  return i % 5 === 0 || (i === n - 1 && (i % 5) % 2 === 1);
}

// Build the list of category names once (it never changes).
const CATEGORIES = [
  'All',
  ...SITE.gallery
    .map((g) => g.cat)
    .filter((c, i, a) => c && a.indexOf(c) === i)
    .sort((a, b) => {
      const i = SITE.galleryOrder.indexOf(a);
      const j = SITE.galleryOrder.indexOf(b);
      return (i < 0 ? 99 : i) - (j < 0 ? 99 : j);
    }),
];

export default function Gallery() {
  // Which category is picked right now? Starts on "All".
  const [category, setCategory] = useState('All');

  const photos = SITE.gallery.filter((g) => category === 'All' || g.cat === category);

  return (
    <section className="light" id="gallery">
      <div className="center">
        <p className="mini">Gallery</p>
        <h2>Our work</h2>
        <p className="sub" style={{ display: 'block', maxWidth: 'none', marginBottom: 6 }}>
          Photography, video and content for brands, events and individuals.
        </p>
        <p className="sub" style={{ marginTop: 0 }}>
          Every project has its own story.
        </p>

        {/* Buttons on desktop */}
        <div className="cats" id="cats" role="tablist" aria-label="Work categories">
          {CATEGORIES.map((c) => (
            <button
              key={c}
              type="button"
              role="tab"
              className={c === category ? 'on' : ''}
              aria-selected={c === category}
              onClick={() => setCategory(c)}
            >
              {c}
            </button>
          ))}
        </div>

        {/* Dropdown on phones */}
        <select
          className="catsel"
          id="catsel"
          aria-label="Work category"
          value={category}
          onChange={(e) => setCategory(e.target.value)}
        >
          {CATEGORIES.map((c) => (
            <option key={c} value={c}>
              {c}
            </option>
          ))}
        </select>
      </div>

      <div className="grid" id="grid">
        {photos.map((g, i) => (
          <figure
            key={category + i}
            className={'tile' + (wideFor(i, photos.length) ? ' wide' : '')}
            style={{ '--span': spanFor(i, photos.length), '--h': (i * 47) % 360 }}
          >
            {g.src ? (
              <>
                <img
                  src={g.src}
                  style={g.pos ? { objectPosition: g.pos } : undefined}
                  alt={g.alt || g.label}
                  loading="lazy"
                />
                <figcaption>{g.label}</figcaption>
              </>
            ) : (
              <span className="ph">{g.label}</span>
            )}
          </figure>
        ))}
      </div>
    </section>
  );
}
