import { useState, useEffect, useRef } from 'react';
import { Icon } from '@iconify/react';
import WorkLink from './WorkLink';
import RevealOnScroll from './RevealOnScroll';
import {
  BarcodeTag,
  HandDrawnUnderlineSvg,
  PaperclipSvg,
  PostageStampBadge,
} from './ArchivalAccents';
import { ASSETS, getContactSrcSet } from '../constants/assets';
import { useLanguage } from '../context/LanguageContext';

const FOOTER_LINKS = [
  { href: 'https://www.instagram.com/sevenupfresquito/', label: '@sevenupfresquito', image: ASSETS.Sevenup, key: '1' },
  { href: 'https://www.instagram.com/quesoenpolvo/', label: '@quesoenpolvo', image: ASSETS.Queso, key: '2' },
  { href: 'https://www.lomography.com/homes/charili/photos?order=trending', label: 'Lomography', image: ASSETS.Lomography, key: '3' },
  { href: 'https://www.linkedin.com/in/charili/', label: 'LinkedIn', image: ASSETS.Linkedin, key: '4' },
  { href: 'mailto:charidelafreedom@gmail.com', label: 'Email', image: ASSETS.Email, key: '5' },
];

const MARQUEE_ICONS = [
  'material-symbols:photo-camera-outline-rounded',
  'material-symbols:movie-edit-outline-rounded',
  'material-symbols:theaters-rounded',
  'material-symbols:camera-outline-rounded',
  'material-symbols:mic-outline-rounded',
  'material-symbols:star-shine-outline-rounded',
  'material-symbols:photo-filter-rounded',
  'material-symbols:gallery-thumbnail-outline-rounded',
  'material-symbols:draw-abstract-outline',
  'material-symbols:wb-incandescent-outline-rounded',
  'material-symbols:dirty-lens-outline-rounded',
  'material-symbols:music-cast-rounded',
  'material-symbols:blur-on',
  'material-symbols:speed-camera-outline-rounded',
  'material-symbols:radio-outline-rounded',
  'material-symbols:extension-outline',
];

const SPROCKETS_PER_FRAME = [0, 1, 2];

export default function Footer() {
  const { lang, t } = useLanguage();
  const [hoveredKey, setHoveredKey] = useState(null);
  const footerRef = useRef(null);
  const previewImgsRef = useRef([]);

  const links = FOOTER_LINKS;

  // Decode all 5 contact preview images eagerly on mount so first hover renders in 0ms
  useEffect(() => {
    previewImgsRef.current.forEach((imgEl) => {
      if (imgEl && typeof imgEl.decode === 'function') {
        imgEl.decode().catch(() => {});
      }
    });
  }, []);

  // Auto-cycle contact preview on mobile only while footer is visible
  useEffect(() => {
    const isMobile = window.innerWidth < 768;
    if (!isMobile) return;

    let index = 0;
    const interval = setInterval(() => {
      index = (index % links.length) + 1;
      setHoveredKey(index.toString());
    }, 2500);

    return () => clearInterval(interval);
  }, [links.length]);

  const repeatedIcons = [...MARQUEE_ICONS, ...MARQUEE_ICONS, ...MARQUEE_ICONS];

  return (
    <footer ref={footerRef} id="contacto" className="bg-background pt-6 z-0 relative overflow-hidden">
      {/* Permanently mounted & decoded contact hover previews for instant 0ms first-hover display */}
      <div aria-hidden="true" className="absolute inset-0 z-40 pointer-events-none">
        {links.map((link, idx) => (
          <img
            key={link.key}
            ref={(el) => {
              previewImgsRef.current[idx] = el;
            }}
            src={link.image}
            srcSet={getContactSrcSet(link.image)}
            sizes="100vw"
            alt=""
            loading="eager"
            decoding="async"
            className={`absolute inset-0 w-full h-full object-cover pointer-events-none mix-blend-multiply dark:mix-blend-screen transition-opacity duration-200 ease-out will-change-[opacity] ${
              hoveredKey === link.key ? 'opacity-55' : 'opacity-0'
            }`}
          />
        ))}
      </div>

      {/* Compact decorative 35mm filmstrip marquee (light archival strip in Day Mode, cinema dark in Night Mode, non-interactive, never pauses on hover) */}
      <div
        aria-hidden="true"
        className="relative z-50 mb-10 border-y border-[#111111]/75 dark:border-[#FFE600]/75 bg-[#F2F1EA] dark:bg-[#0A0A10] select-none pointer-events-none"
      >
        <div className="marquee">
          <div className="marquee-content items-stretch">
            {repeatedIcons.map((iconName, i) => (
              <div
                key={`${iconName}-${i}`}
                className="filmstrip-cell relative inline-flex flex-col justify-between shrink-0 w-[84px] sm:w-[96px] border-r border-[#111111]/15 dark:border-[#2F2F3E]"
              >
                {/* Top moving 35mm sprocket rail */}
                <div className="filmstrip-rail flex items-center justify-around px-2 py-1 bg-[#E5E3D8] dark:bg-[#050508] border-b border-[#111111]/15 dark:border-[#242430]">
                  {SPROCKETS_PER_FRAME.map((hole) => (
                    <span key={`top-${hole}`} className="filmstrip-hole" />
                  ))}
                </div>

                {/* Compact center film frame */}
                <div className="flex items-center justify-center py-2.5 sm:py-3 px-2 bg-[#fbfbfe] dark:bg-[#12121A] text-[#111111] dark:text-[#FFE600]">
                  <Icon icon={iconName} className="text-xl sm:text-2xl" />
                </div>

                {/* Bottom moving 35mm sprocket rail */}
                <div className="filmstrip-rail flex items-center justify-around px-2 py-1 bg-[#E5E3D8] dark:bg-[#050508] border-t border-[#111111]/15 dark:border-[#242430]">
                  {SPROCKETS_PER_FRAME.map((hole) => (
                    <span key={`bot-${hole}`} className="filmstrip-hole" />
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Sección Contacto — Tarjeta de Archivo limpia */}
      <RevealOnScroll
        distance={32}
        duration={650}
        threshold={0.15}
        className="flex flex-col items-center relative z-50 pb-14 sm:pb-20 max-w-5xl mx-auto px-6"
      >
        <div className="archival-binder-sheet relative w-full p-6 sm:p-10 md:p-12 flex flex-col items-center bg-[#fbfbfe]/95 dark:bg-[#010104]/95 backdrop-blur-sm">
          <span className="tape-strip tape-tl hidden sm:block" aria-hidden="true" />
          <PaperclipSvg className="w-7 h-14 text-[#111111] dark:text-[#FFE600] absolute -top-7 right-8 z-30 rotate-6" />

          {/* Top Metadata Row */}
          <div
            aria-hidden="true"
            className="w-full flex flex-wrap items-center justify-between gap-3 pb-4 mb-6 border-b border-dashed border-[#33333D] dark:border-[#D4D4DC] text-[#33333D] dark:text-[#E5E5E5]"
          >
            <div className="flex items-center gap-2">
              <span className="archival-mono text-[11px] font-semibold uppercase tracking-[0.2em]">
                {t('Contacto directo · Estudio & Rodajes', 'Direct contact · Studio & Shoots')}
              </span>
            </div>
            <div className="flex items-center gap-3">
              <BarcodeTag code="CHARI-CONTACT" />
              <PostageStampBadge year="2026" label="MAIL" className="hidden sm:inline-flex" />
            </div>
          </div>

          <RevealOnScroll
            as="p"
            delay={40}
            distance={20}
            className="text-text text-[15px] sm:text-base text-center uppercase py-2 max-w-2xl font-body leading-relaxed"
          >
            {lang === 'en' ? (
              <>
                If you have an <strong>idea running through your head</strong>, don’t let it slip away. <strong>Write to me</strong> and let’s see what we can create.
              </>
            ) : (
              <>
                Si tienes una <strong>idea rondando la cabeza</strong>, no la dejes escapar. <strong>Escríbeme</strong> y veamos qué puede salir de ahí.
              </>
            )}
          </RevealOnScroll>

          <div className="relative inline-flex flex-col items-center my-6">
            <RevealOnScroll
              as="h2"
              delay={120}
              distance={26}
              className="text-text text-3xl sm:text-5xl font-heading text-center max-w-3xl uppercase tracking-wider"
            >
              {t('¿Nos ponemos en contacto?', 'Shall we get in touch?')}
            </RevealOnScroll>
            <HandDrawnUnderlineSvg className="w-56 sm:w-80 h-3.5 text-primary mt-1" />
          </div>

          <div className="flex flex-col sm:flex-row flex-wrap justify-center items-center gap-5 sm:gap-10 mt-6 pt-6 border-t border-dashed border-[#33333D] dark:border-[#D4D4DC] w-full">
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
                className="text-text text-lg sm:text-xl inline-flex items-center"
              >
                <WorkLink href={href}>{label}</WorkLink>
              </RevealOnScroll>
            ))}
          </div>
        </div>
      </RevealOnScroll>

      {/* Footer base */}
      <div className="relative w-full pt-8 pb-12 flex flex-col items-center justify-center">
        <div className="relative z-50 text-text flex flex-col items-center">
          <p className="p-6 text-center text-sm sm:text-base font-body pointer-events-none">
            © {new Date().getFullYear()} ChariLi. {t('Todos los derechos reservados.', 'All rights reserved.')}
          </p>
          <p className="px-6 pt-6 pb-2 text-center text-sm sm:text-base font-body border-t border-dashed border-[#33333D] dark:border-[#D4D4DC] w-max pointer-events-none uppercase tracking-widest">
            {t('website diseñada & desarrollada por', 'website designed & developed by')}
          </p>
          <p className="text-center text-sm sm:text-base font-body">
            <WorkLink
              href="https://belencastillo.netlify.app/"
              className="uppercase tracking-wider font-bold"
              aria-label={t(
                'Sitio web de June Castillo, se abre en una nueva pestaña',
                'June Castillo website, opens in a new tab'
              )}
            >
              june castillo
            </WorkLink>
          </p>
        </div>
      </div>

      {/* Zine Editorial Checkerboard Bottom Border */}
      <div aria-hidden="true" className="checkerboard-strip relative z-50" />
    </footer>
  );
}
