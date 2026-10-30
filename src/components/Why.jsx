import { SITE } from '../data/site.js';
import Icon, { STAT_ICONS } from './Icon.jsx';

const POINTS = ['Everything under one roof', 'Creativity & passion', 'Precision in every detail'];

export default function Why() {
  return (
    <section className="why" id="why">
      <div className="center">
        <p className="mini">Why choose us</p>
        <h2>Why {SITE.name.split(' ').map((w) => w[0] + w.slice(1).toLowerCase()).join(' ')} 🍊?</h2>
        <p className="lead">
          We are more than a creative studio. We are your partner in making ideas unforgettable.
        </p>
        <p className="lead">
          Whether you need engaging social media content, professional photography, high-quality
          videos, exceptional musical talent, or complete event coverage, we provide everything under
          one roof with creativity, passion and precision.
        </p>
        <div className="stats">
          {POINTS.map((t, i) => (
            <div key={t} className="stat">
              <Icon d={STAT_ICONS[i]} size={26} />
              {t}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
