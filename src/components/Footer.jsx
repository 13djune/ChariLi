import { useState, useEffect } from 'react';
import { Icon } from '@iconify/react';
import WorkLink from './WorkLink';
import RevealOnScroll from './RevealOnScroll';

import { ASSETS } from '../constants/assets';

export default function Footer() {
  const [hoveredKey, setHoveredKey] = useState(null);

  const links = [
    { href: "https://www.instagram.com/sevenupfresquito/", label: "@sevenupfresquito", image: ASSETS.Sevenup, key: "1" },
    { href: "https://www.instagram.com/quesoenpolvo/", label: "@quesoenpolvo", image: ASSETS.Queso, key: "2" },
    { href: "https://www.lomography.com/homes/charili/photos?order=trending", label: 'Lomography', image: ASSETS.Lomography, key: "3" },
    { href: "https://www.linkedin.com/in/charili/", label: "LinkedIn", image: ASSETS.Linkedin, key: "4" },
    { href: "mailto:charidelafreedom@gmail.com", label: 'Email', image: ASSETS.Email, key: "5" },
  ];

  const icons = [
    'material-symbols:photo-camera-outline-rounded', 'material-symbols:audio-video-receiver-outline-rounded',
    'material-symbols:extension-outline', 'material-symbols:mic-outline-rounded', 'material-symbols:movie-edit-outline-rounded',
    'material-symbols:blur-on', 'material-symbols:dirty-lens-outline-rounded', 'material-symbols:theaters-rounded',
    'material-symbols:playing-cards-outline-rounded', 'material-symbols:music-cast-rounded', 'material-symbols:filter-drama-outline-rounded',
    'mdi:star-four-points-outline', 'material-symbols:camera-outline-rounded', 'material-symbols:star-shine-outline-rounded',
    'material-symbols:dinner-dining-outline-rounded', 'material-symbols:psychiatry-outline-rounded', 'material-symbols:speed-camera-outline-rounded',
    'material-symbols:confirmation-number-outline-rounded', 'material-symbols:beach-access-rounded', 'material-symbols:fragrance-rounded',
    'material-symbols:mic-external-on-outline-rounded', 'material-symbols:photo-filter-rounded', 'material-symbols:phonelink-ring-rounded',
    'material-symbols:gallery-thumbnail-outline-rounded', 'material-symbols:radio-outline-rounded', 'material-symbols:draw-abstract-outline',
    'material-symbols:folder-zip-outline-rounded', 'material-symbols:draw', 'material-symbols:trail-length-outline-rounded',
    'material-symbols:electrical-services-rounded', 'material-symbols:dirty-lens-outline-rounded', 'material-symbols:wb-incandescent-outline-rounded',
  ];

  
  // Preload contact hover images in memory and auto-cycle on mobile
  useEffect(() => {
    links.forEach((l) => {
      const preload = new Image();
      preload.src = l.image;
    });

    const isMobile = window.innerWidth < 768;
    if (!isMobile) return;

    let index = 0;
    const interval = setInterval(() => {
      index = (index % links.length) + 1;
      setHoveredKey(index.toString());
    }, 2500);

    return () => clearInterval(interval);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const hoveredImage = links.find(link => link.key === hoveredKey)?.image;

  return (
    <footer id="contacto" className="bg-background pt-8 z-0 relative overflow-hidden">
      {hoveredImage && (
        <img
          src={hoveredImage}
          alt="hover"
          decoding="async"
          className="absolute inset-0 w-full h-full object-cover opacity-70 z-40 pointer-events-none mix-blend-multiply dark:mix-blend-screen transition-opacity duration-300"
        />
      )}

      {/* Marquee de iconos */}
      <div className="relative overflow-hidden z-50 mb-12" aria-hidden="true">
        <div className="marquee">
          <div className="marquee-content mb-4">
            {[...icons, ...icons, ...icons].map((icon, i) => (
              <Icon
                key={i}
                icon={icon}
                className="mx-6 text-primary text-3xl sm:text-4xl"
              />
            ))}
          </div>
        </div>
      </div>

      {/* Seccion Contacto */}
      <RevealOnScroll
        distance={32}
        duration={650}
        threshold={0.15}
        className="flex flex-col items-center relative z-50 pb-16 sm:pb-24 max-w-7xl mx-auto px-6"
      >
        <RevealOnScroll
          as="p"
          delay={40}
          distance={20}
          className="text-text text-sm sm:text-base text-center uppercase py-4 max-w-2xl font-body"
        >
          Si tienes una <strong>idea rondando la cabeza</strong>, no la dejes escapar. <strong>Escríbeme</strong> y veamos qué puede salir de ahí.
        </RevealOnScroll>
        <RevealOnScroll
          as="h2"
          delay={120}
          distance={26}
          className="text-text text-3xl sm:text-5xl font-heading text-center my-8 max-w-3xl uppercase tracking-wider"
        >
          ¿Nos ponemos en contacto?
        </RevealOnScroll>
        <div className="flex flex-col sm:flex-row flex-wrap justify-center items-center gap-5 sm:gap-10 my-8 w-full">
          {links.map(({ href, label, key }, idx) => (
            <RevealOnScroll
              key={key}
              delay={180 + idx * 60}
              distance={22}
              duration={550}
              onMouseEnter={() => setHoveredKey(key)}
              onMouseLeave={() => setHoveredKey(null)}
              onTouchStart={() => setHoveredKey(key)}
              onTouchEnd={() => setTimeout(() => setHoveredKey(null), 1000)}
              onFocus={() => setHoveredKey(key)}
              onBlur={() => setHoveredKey(null)}
              className="text-text text-lg sm:text-xl"
            >
              <WorkLink href={href}>{label}</WorkLink>
            </RevealOnScroll>
          ))}
        </div>
      </RevealOnScroll>

            {/* Footer base sin Lava */}
      <div className="relative w-full py-16 flex flex-col items-center justify-center">
        <div className="relative z-50 text-text flex flex-col items-center">
          <p className="p-6 text-center text-sm sm:text-base font-body pointer-events-none">
            © {new Date().getFullYear()} ChariLi. Todos los derechos reservados.
          </p>
          <p className="px-6 pt-6 pb-2 text-center text-sm sm:text-base font-body border-t border-text/30 w-max pointer-events-none uppercase tracking-widest">
            website diseñada & desarrollada por
          </p>
          <p className="text-center text-sm sm:text-base font-body">
            <WorkLink
              href="https://belencastillo.netlify.app/"
              className="uppercase tracking-wider font-bold"
              aria-label="Sitio web de June Castillo, se abre en una nueva pestaña"
            >
              june castillo
            </WorkLink>
          </p>
        </div>
      </div>
    </footer>
  );
}
