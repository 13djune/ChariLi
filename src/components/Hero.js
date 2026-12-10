import { useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Icon } from '@iconify/react';
import PaintRevealImage from '../components/PaintRevealImage';
import { useLanguage } from '../context/LanguageContext';

export default function Hero() {
  const { lang, t } = useLanguage();
  const paintRef = useRef(null);
  const [hasInteracted, setHasInteracted] = useState(false);
  const [isFullyRevealed, setIsFullyRevealed] = useState(false);

  const handleSectionMove = (e) => {
    const touch = e.touches && e.touches[0];
    const clientX = touch ? touch.clientX : e.clientX;
    const clientY = touch ? touch.clientY : e.clientY;
    paintRef.current?.sprayAtClientPoint(clientX, clientY, touch ? 64 : 74);
  };

  const handleRevealClick = () => {
    paintRef.current?.revealCanvas();
  };

  return (
    <section
      className="relative select-none overflow-hidden"
      onMouseMove={handleSectionMove}
      onTouchMove={handleSectionMove}
    >
      {/* Contenido central limpio: únicamente logotipo y subtítulo para no interferir con el lienzo grafiti */}
      <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none z-10 px-6">
        <motion.h1
          initial={{ opacity: 0, y: 28, scale: 0.78, rotate: -4, filter: 'blur(6px)' }}
          animate={{ opacity: 1, y: 0, scale: 1, rotate: 0, filter: 'blur(0px)' }}
          transition={{ type: 'spring', stiffness: 320, damping: 18, mass: 0.7 }}
          className="font-Graffiti text-6xl sm:text-8xl md:text-[9.5rem] lg:text-[11rem] leading-none text-[#111111] hover:text-primary dark:text-[#FFE600] dark:hover:text-[#FFFFFF] text-center pointer-events-auto transition-colors duration-300 drop-shadow-[0_6px_28px_rgba(0,0,0,0.28)] dark:drop-shadow-[0_6px_32px_rgba(255,230,0,0.25)] cursor-default"
        >
          ChariLi
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 18, scale: 0.9 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ type: 'spring', stiffness: 380, damping: 22, delay: 0.14 }}
          className="font-body text-[#111111] dark:text-[#FFFFFF] text-center text-base sm:text-xl md:text-2xl mt-3 tracking-wide drop-shadow-md pointer-events-none bg-[#fbfbfe]/95 dark:bg-[#010104]/90 backdrop-blur-sm px-6 py-2 rounded-full border border-[#111111] dark:border-[#FFE600]"
        >
          {lang === 'en' ? (
            <>
              Audiovisual <strong className="font-bodyBold">Creative</strong>
            </>
          ) : (
            <>
              <strong className="font-bodyBold">Creativa</strong> Audiovisual
            </>
          )}
        </motion.p>
      </div>

      {/* Micro-indicador de descubrimiento (Desktop) y botón "Revelar lienzo" (Táctil / Móvil) */}
      <div className="absolute bottom-7 inset-x-0 z-20 flex flex-col items-center justify-center gap-2.5 px-4 pointer-events-none">
        <AnimatePresence>
          {!hasInteracted && (
            <motion.div
              key="desktop-spray-hint"
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 6 }}
              transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
              className="hidden md:inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#fbfbfe]/95 dark:bg-[#010104]/95 backdrop-blur-sm border border-[#111111] dark:border-[#E5E5E5] text-[#111111] dark:text-[#FFFFFF] archival-mono text-xs font-semibold tracking-wider"
            >
              <span>{t('[ Mueve el cursor para revelar ]', '[ Move cursor to reveal ]')}</span>
            </motion.div>
          )}
        </AnimatePresence>

        <AnimatePresence>
          {!isFullyRevealed && (
            <motion.button
              key="reveal-canvas-btn"
              type="button"
              onClick={handleRevealClick}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 8 }}
              transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
              className="pointer-events-auto md:hidden inline-flex items-center gap-2 px-4 py-2 min-h-[44px] rounded-full bg-[#fbfbfe]/95 dark:bg-[#010104]/95 backdrop-blur-sm text-[#111111] dark:text-[#FFFFFF] border border-[#111111] dark:border-[#FFE600] hover:bg-[#111111] hover:text-[#FFFFFF] dark:hover:bg-[#FFE600] dark:hover:text-[#000000] active:bg-[#111111] active:text-[#FFFFFF] dark:active:bg-[#FFE600] dark:active:text-[#000000] active:scale-95 transition-all duration-200 archival-mono text-xs font-semibold tracking-wider cursor-pointer focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#111111] dark:focus-visible:outline-[#FFE600]"
              aria-label={t('Revelar imagen completa del lienzo', 'Reveal full canvas image')}
            >
              <Icon icon="material-symbols:auto-fix-high-rounded" width="16" height="16" aria-hidden="true" />
              <span>{t('Revelar lienzo', 'Reveal canvas')}</span>
            </motion.button>
          )}
        </AnimatePresence>
      </div>

      <PaintRevealImage
        ref={paintRef}
        onFirstInteract={() => setHasInteracted(true)}
        onRevealChange={(revealed) => setIsFullyRevealed(revealed)}
      />
    </section>
  );
}
