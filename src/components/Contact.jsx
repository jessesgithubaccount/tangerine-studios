import { SITE } from '../data/site.js';
import { wa } from '../utils.js';

export default function Contact() {
  // When the form is sent, build a message and open WhatsApp with it.
  function handleSubmit(e) {
    e.preventDefault();
    const f = e.target.elements;
    const text =
      `Hello, I am ${f.name.value}.\nI am interested in: ${f.type.value}.` +
      (f.date.value ? `\nDate: ${f.date.value}` : '') +
      (f.msg.value ? `\n${f.msg.value}` : '') +
      `\nPhone: ${f.phone.value}`;
    window.open(wa(text), '_blank', 'noopener');
  }

  return (
    <section className="light contact" id="contact">
      <span className="corner tl"></span>
      <span className="corner tr"></span>
      <span className="corner bl"></span>
      <span className="corner br"></span>

      <div className="contact-in">
        <div>
          <p className="mini">Contact</p>
          <h2 className="left">Need something different?</h2>
          <p className="sub">
            Let’s make your ideas unforgettable. Tell us what you need: social media, photos, video,
            music or event coverage. This opens WhatsApp with your message ready to send, and we will
            reply there.
          </p>
          <ul className="cinfo">
            <li>
              <small>Phone / WhatsApp</small>
              <a href={wa('Hello!')} target="_blank" rel="noopener">
                {SITE.whatsappShown}
              </a>
            </li>
            <li>
              <small>Email</small>
              <a href={`mailto:${SITE.email}`}>{SITE.email}</a>
            </li>
            <li>
              <small>Website</small>
              <a href={`https://${SITE.website}`} target="_blank" rel="noopener">
                {SITE.website}
              </a>
            </li>
          </ul>
        </div>

        <form id="f" onSubmit={handleSubmit}>
          <input name="name" placeholder="Full name" required autoComplete="name" />
          <input name="phone" type="tel" placeholder="Phone number" required autoComplete="tel" />
          <select name="type" required defaultValue="">
            <option value="" disabled>
              What do you need?
            </option>
            {SITE.eventTypes.map((t) => (
              <option key={t}>{t}</option>
            ))}
          </select>
          <input name="date" type="date" aria-label="Event date" />
          <textarea
            name="msg"
            rows="4"
            placeholder="Message (venue, number of guests, anything else)"
          ></textarea>
          <label className="chk">
            <input type="checkbox" required />
            <span>
              I agree to be contacted about my enquiry. Your details are used as explained in our{' '}
              <a href="privacy.html" target="_blank" rel="noopener">
                Privacy Policy
              </a>
              .
            </span>
          </label>
          <button className="btn dark">Ask Quote</button>
        </form>
      </div>
    </section>
  );
}
