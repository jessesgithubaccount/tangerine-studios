import { useState } from 'react';
import { SITE } from './data/site.js';
import Hero from './components/Hero.jsx';
import About from './components/About.jsx';
import Gallery from './components/Gallery.jsx';
import Services from './components/Services.jsx';
import Contact from './components/Contact.jsx';
import Why from './components/Why.jsx';
import Footer from './components/Footer.jsx';
import ToTop from './components/ToTop.jsx';
import SkipPhotos from './components/SkipPhotos.jsx';

export default function App() {
  // The Hero, Services and Footer all need to know which service tab is picked,
  // so the tab lives here in App (the parent) and is handed down to each of them.
  const [tab, setTab] = useState(Object.keys(SITE.packages)[0]);

  return (
    <>
      <Hero onPickTab={setTab} />
      <About />
      <Gallery />
      <Services tab={tab} onPickTab={setTab} />
      <Contact />
      <Why />
      <Footer onPickTab={setTab} />
      <ToTop />
      <SkipPhotos />
    </>
  );
}
