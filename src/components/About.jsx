import { SITE } from '../data/site.js';
import Icon, { STAT_ICONS } from './Icon.jsx';

export default function About() {
  return (
    <section className="about" id="about">
      <div className="about-wrap">
        {SITE.aboutImage && (
          <figure className="about-photo">
            <img src={SITE.aboutImage} alt={SITE.aboutAlt} width="640" height="640" loading="lazy" />
          </figure>
        )}
        <div className="about-in">
          <p className="label">
            <i className="line"></i>About us
          </p>
          {SITE.about.map((text) => (
            <p key={text} className="lead">
              {text}
            </p>
          ))}
          <div className="stats">
            {SITE.stats.map((text, i) => (
              <div key={text} className="stat">
                <Icon d={STAT_ICONS[i]} size={26} />
                {text}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
