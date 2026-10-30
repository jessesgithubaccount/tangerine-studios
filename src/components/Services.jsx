import { useEffect, useRef, useState } from 'react';
import { SITE } from '../data/site.js';
import { wa, formatNumber } from '../utils.js';

const money = (n) => 'KES ' + formatNumber(n);

// "tab" and "onPickTab" come from App, because the Hero and Footer can change the tab too.
export default function Services({ tab, onPickTab }) {
  const keys = Object.keys(SITE.packages);
  const pack = SITE.packages[tab];

  // The cards wait (paused animation) until they scroll into view.
  const [waiting, setWaiting] = useState('IntersectionObserver' in window);
  const listRef = useRef(null);

  useEffect(() => {
    if (!('IntersectionObserver' in window) || !listRef.current) return;
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting) {
          setWaiting(false);
          observer.disconnect();
        }
      },
      { threshold: 0.15 }
    );
    observer.observe(listRef.current);
    return () => observer.disconnect();
  }, []);

  return (
    <section className="pack" id="packages">
      <div className="center">
        <h2>Our services</h2>
        <p className="sub big">
          Photography, music, social media and event coverage, all under one roof.
        </p>
        <p className="cur-note" id="curnote">
          All prices are in Kenya Shillings (KES).
        </p>

        <div className="tabs" role="tablist" id="tabs">
          {keys.map((k) => (
            <button
              key={k}
              role="tab"
              className={k === tab ? 'on' : ''}
              aria-selected={k === tab}
              onClick={() => onPickTab(k)}
            >
              {SITE.packages[k].tab}
            </button>
          ))}
        </div>

        <select
          className="tabsel"
          id="tabsel"
          aria-label="Service category"
          value={tab}
          onChange={(e) => onPickTab(e.target.value)}
        >
          {keys.map((k) => (
            <option key={k} value={k}>
              {SITE.packages[k].tab}
            </option>
          ))}
        </select>
      </div>

      <div className={'rates' + (waiting ? ' wait' : '')} id="cards" ref={listRef}>
        <p className="rate-note">{pack.note}</p>
        {pack.items.map((it, i) => (
          <article className="rate" key={tab + i} style={{ '--i': i }}>
            <div>
              <h3>{it.t}</h3>
              <p>{it.d}</p>
              {it.l && (
                <ul>
                  {it.l.map((x) => (
                    <li key={x}>{x}</li>
                  ))}
                </ul>
              )}
            </div>
            <div className="pr">
              <s>{money(it.o)}</s>
              <b>{money(it.p)}</b>
              {it.u && <small>{it.u}</small>}
            </div>
            <a
              className="bk"
              href={wa('Hello! I would like to book: ' + it.t)}
              target="_blank"
              rel="noopener"
            >
              Book on WhatsApp
            </a>
          </article>
        ))}
      </div>
    </section>
  );
}
