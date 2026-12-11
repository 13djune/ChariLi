import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { ASSETS } from '../data/portfolio';
import { useLanguage } from '../context/LanguageContext';

const FRAME_CODES = ['11A', '12A', '13', '14A', '15', '16A', '17'];
const SPROCKET_SLOTS = [0, 1, 2, 3, 4, 5];

const NEGATIVE_FILTER = 'invert(0.92) contrast(1.12) sepia(0.25) hue-rotate(180deg) brightness(1.08)';
const POSITIVE_FILTER = 'invert(0) contrast(1.04) sepia(0) hue-rotate(0deg) brightness(1.03)';

const ADVANCE_MS = 760;
const DEVELOP_HOLD_MS = 820;
const EXPAND_MS = 480;

function pickRandomFilmFrames() {
  const total = ASSETS.GALLERY.length;
  const indices = Array.from({ length: total }, (_, i) => i);

  for (let i = indices.length - 1; i > 0; i -= 1) {
    const j = Math.floor(Math.random() * (i + 1));
    [indices[i], indices[j]] = [indices[j], indices[i]];
  }

  let selected = indices.slice(0, FRAME_CODES.length);

  try {
    const lastCenter = Number(sessionStorage.getItem('charili_preloader_idx'));
    if (!Number.isNaN(lastCenter) && selected[3] === lastCenter && indices.length > FRAME_CODES.length) {
      selected[3] = indices[FRAME_CODES.length];
    }
    sessionStorage.setItem('charili_preloader_idx', String(selected[3]));
  } catch {
    // Ignore storage access errors in restricted contexts
  }

  return FRAME_CODES.map((code, pos) => {
    const idx = selected[pos];
    const isHeroFrame = pos === 3;
    return {
      code,
      src: ASSETS.GALLERY_THUMBS[idx],
      fullSrc: isHeroFrame ? ASSETS.GALLERY[idx] : undefined,
      isHeroFrame,
    };
  });
}

export default function Preloader() {
  const { t } = useLanguage();
  const [filmFrames] = useState(pickRandomFilmFrames);
  // Phases: 'advancing' -> 'developing' -> 'expanding' -> 'done'
  const [phase, setPhase] = useState('advancing');
  const [reducedMotion] = useState(
    () =>
      typeof window !== 'undefined' &&
      Boolean(window.matchMedia?.('(prefers-reduced-motion: reduce)').matches)
  );

  useEffect(() => {
    if (reducedMotion) {
      setPhase('developing');
      const fadeTimer = setTimeout(() => setPhase('expanding'), 420);
      const doneTimer = setTimeout(() => setPhase('done'), 680);
      return () => {
        clearTimeout(fadeTimer);
        clearTimeout(doneTimer);
      };
    }

    const developTimer = setTimeout(() => setPhase('developing'), ADVANCE_MS);
    const expandTimer = setTimeout(
      () => setPhase('expanding'),
      ADVANCE_MS + DEVELOP_HOLD_MS
    );
    const doneTimer = setTimeout(
      () => setPhase('done'),
      ADVANCE_MS + DEVELOP_HOLD_MS + EXPAND_MS
    );

    return () => {
      clearTimeout(developTimer);
      clearTimeout(expandTimer);
      clearTimeout(doneTimer);
    };
  }, [reducedMotion]);

  if (phase === 'done') return null;

  const isDeveloped = phase === 'developing' || phase === 'expanding';
  const isExpanding = phase === 'expanding';

  // Reduced-motion path: calm positive preview with gentle fade, no mechanical drag or zoom
  if (reducedMotion) {
    return (
      <motion.div
        aria-hidden={isExpanding}
        role={isExpanding ? undefined : 'status'}
        aria-label={t('Cargando archivo visual de Chari Li', 'Loading Chari Li visual archive')}
        initial={{ opacity: 1 }}
        animate={{ opacity: isExpanding ? 0 : 1 }}
        transition={{ duration: 0.24, ease: 'easeOut' }}
        className={`fixed inset-0 z-[200] flex flex-col items-center justify-center gap-4 bg-[#08080A] text-[#FFFFFF] select-none px-6 ${
          isExpanding ? 'pointer-events-none' : 'pointer-events-auto'
        }`}
      >
        <div className="w-[240px] sm:w-[280px] aspect-[3/2] rounded-[4px] overflow-hidden border-2 border-[#FFE600] bg-[#0F0F13]">
          <img
            src={filmFrames[3].src}
            alt=""
            decoding="async"
            loading="eager"
            className="w-full h-full object-cover"
          />
        </div>
        <p className="archival-mono text-xs sm:text-sm font-bold tracking-[0.26em] uppercase text-[#FFE600] text-center">
          {t('CHARILI — ARCHIVO VISUAL', 'CHARILI — VISUAL ARCHIVE')}
        </p>
      </motion.div>
    );
  }

  return (
    <motion.div
      aria-hidden={isExpanding}
      role={isExpanding ? undefined : 'status'}
      aria-live="off"
      aria-label={t('Cargando archivo visual de Chari Li', 'Loading Chari Li visual archive')}
      initial={{ opacity: 1 }}
      animate={{ opacity: isExpanding ? 0 : 1 }}
      transition={{
        duration: isExpanding ? 0.5 : 0.2,
        delay: isExpanding ? 0.08 : 0,
        ease: [0.76, 0, 0.24, 1],
      }}
      className={`fixed inset-0 z-[200] flex flex-col items-center justify-center overflow-hidden bg-[#08080A] text-[#FFFFFF] select-none ${
        isExpanding ? 'pointer-events-none' : 'pointer-events-auto'
      }`}
    >
      {/* Subtle Light-Table Backlight Behind the Center Loupe */}
      <motion.div
        aria-hidden="true"
        initial={{ opacity: 0.22, scale: 0.94 }}
        animate={{
          opacity: isExpanding ? 0 : isDeveloped ? 0.55 : 0.22,
          scale: isDeveloped ? 1.06 : 0.94,
        }}
        transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
        className="pointer-events-none absolute w-[340px] sm:w-[460px] h-[260px] sm:h-[320px] rounded-full blur-3xl"
        style={{
          background:
            'radial-gradient(circle, rgba(255,230,0,0.42) 0%, rgba(255,230,0,0.12) 48%, transparent 74%)',
        }}
      />

      {/* Filmstrip + Loupe Stage */}
      <div className="relative w-full flex items-center justify-center">
        {/* Continuous Horizontal 35mm Negative Strip (7 frames, center idx 3 = FRAME 14A) */}
        <motion.div
          initial={{ x: '28.57%' }}
          animate={{ x: ['28.57%', '15.2%', '14.28%', '0%'] }}
          transition={{
            duration: ADVANCE_MS / 1000,
            times: [0, 0.42, 0.54, 1],
            ease: [0.22, 1, 0.36, 1],
          }}
          className="relative flex items-stretch shrink-0 will-change-transform"
        >
          {/* Film Base Background Strip (fades during portal expansion) */}
          <motion.div
            aria-hidden="true"
            animate={{ opacity: isExpanding ? 0 : 1 }}
            transition={{ duration: 0.24, ease: 'easeOut' }}
            className="pointer-events-none absolute inset-0 bg-[#0F0F13] border-y border-[#FFFFFF]/20 shadow-[0_24px_70px_rgba(0,0,0,0.9)]"
          />

          {filmFrames.map((frame) => {
            const isCenter = Boolean(frame.isHeroFrame);

            return (
              <div
                key={frame.code}
                className="relative flex flex-col justify-between shrink-0 w-[236px] sm:w-[288px] md:w-[328px] px-2.5 sm:px-3 py-2.5 sm:py-3"
              >
                {/* Top 35mm Edge Markings + Sprocket Perforations */}
                <motion.div
                  aria-hidden="true"
                  animate={{ opacity: isExpanding ? 0 : 1 }}
                  transition={{ duration: 0.2, ease: 'easeOut' }}
                  className="relative z-10 flex flex-col gap-1.5 mb-2"
                >
                  <div className="flex items-center justify-between archival-mono text-[10px] font-bold tracking-[0.14em] uppercase text-[#FFE600] leading-none whitespace-nowrap">
                    <span>KODAK PORTRA 400</span>
                    <span className="tabular-nums">{frame.code}</span>
                  </div>
                  <div className="flex items-center justify-between px-1">
                    {SPROCKET_SLOTS.map((slot) => (
                      <span
                        key={`t-${frame.code}-${slot}`}
                        className="w-4 h-2.5 rounded-[2px] bg-[#040406] border border-[#FFFFFF]/25 shadow-[inset_0_1px_2px_rgba(0,0,0,0.9)]"
                      />
                    ))}
                  </div>
                </motion.div>

                {/* 35mm Frame Gate (3:2 ratio) */}
                <motion.div
                  animate={
                    isCenter && isExpanding
                      ? { scale: 3.4, opacity: 0 }
                      : { scale: 1, opacity: isExpanding ? 0 : 1 }
                  }
                  transition={
                    isCenter && isExpanding
                      ? { duration: EXPAND_MS / 1000, ease: [0.76, 0, 0.24, 1] }
                      : { duration: 0.22, ease: 'easeOut' }
                  }
                  className={`relative w-full aspect-[3/2] overflow-hidden rounded-[3px] bg-[#050507] border border-[#FFFFFF]/20 will-change-transform ${
                    isCenter ? 'z-30' : 'z-10'
                  }`}
                >
                  <img
                    src={frame.src}
                    srcSet={
                      frame.fullSrc
                        ? `${frame.src} 300w, ${frame.fullSrc} 1400w`
                        : undefined
                    }
                    sizes="(max-width: 640px) 220px, 320px"
                    alt=""
                    loading="eager"
                    fetchPriority={isCenter ? 'high' : 'auto'}
                    decoding="async"
                    style={{
                      filter:
                        isCenter && isDeveloped
                          ? POSITIVE_FILTER
                          : NEGATIVE_FILTER,
                      transition: isCenter
                        ? 'filter 0.3s cubic-bezier(0.22, 1, 0.36, 1)'
                        : undefined,
                    }}
                    className="w-full h-full object-cover block"
                  />

                  {/* Warm #FFE600 Light-Table Flash at the Moment of Developing */}
                  {isCenter && (
                    <motion.div
                      aria-hidden="true"
                      initial={{ opacity: 0 }}
                      animate={{
                        opacity:
                          phase === 'developing' ? [0, 0.42, 0] : 0,
                      }}
                      transition={{ duration: 0.45, ease: 'easeOut' }}
                      className="pointer-events-none absolute inset-0 bg-[#FFE600] mix-blend-screen"
                    />
                  )}
                </motion.div>

                {/* Bottom Sprocket Perforations + Film Rebate Code */}
                <motion.div
                  aria-hidden="true"
                  animate={{ opacity: isExpanding ? 0 : 1 }}
                  transition={{ duration: 0.2, ease: 'easeOut' }}
                  className="relative z-10 flex flex-col gap-1.5 mt-2"
                >
                  <div className="flex items-center justify-between px-1">
                    {SPROCKET_SLOTS.map((slot) => (
                      <span
                        key={`b-${frame.code}-${slot}`}
                        className="w-4 h-2.5 rounded-[2px] bg-[#040406] border border-[#FFFFFF]/25 shadow-[inset_0_1px_2px_rgba(0,0,0,0.9)]"
                      />
                    ))}
                  </div>
                  <div className="flex items-center justify-between archival-mono text-[10px] font-bold tracking-[0.14em] uppercase text-[#FFE600] leading-none whitespace-nowrap">
                    <span className="tabular-nums">▶ {frame.code}</span>
                    <span>35MM · CHARILI</span>
                  </div>
                </motion.div>
              </div>
            );
          })}
        </motion.div>

        {/* Fixed Central Magnifier / Loupe (Cuentahílos) Framing FRAME 14A */}
        <motion.div
          aria-hidden="true"
          animate={{
            opacity: isExpanding ? 0 : 1,
            scale: isExpanding ? 1.15 : 1,
          }}
          transition={{ duration: 0.26, ease: [0.22, 1, 0.36, 1] }}
          className="pointer-events-none absolute z-40 flex items-center justify-center"
        >
          <div className="relative w-[228px] sm:w-[276px] md:w-[316px] aspect-[3/2] rounded-[6px] border-2 border-[#FFE600] shadow-[0_0_0_1px_rgba(0,0,0,0.9),0_0_28px_rgba(255,230,0,0.28)]">
            {/* Optical Loupe Corner Brackets */}
            <span className="absolute -top-2.5 -left-2.5 w-4 h-4 border-t-2 border-l-2 border-[#FFFFFF]" />
            <span className="absolute -top-2.5 -right-2.5 w-4 h-4 border-t-2 border-r-2 border-[#FFFFFF]" />
            <span className="absolute -bottom-2.5 -left-2.5 w-4 h-4 border-b-2 border-l-2 border-[#FFFFFF]" />
            <span className="absolute -bottom-2.5 -right-2.5 w-4 h-4 border-b-2 border-r-2 border-[#FFFFFF]" />

            {/* Loupe Top Frame Label (WCAG AAA #FFE600 on #08080A = 16.2:1) */}
            <div className="absolute -top-14 sm:-top-16 inset-x-0 flex items-center justify-center gap-2.5">
              <span className="w-4 h-px bg-[#FFE600]/75" />
              <span className="archival-mono text-[11px] sm:text-xs font-bold tracking-[0.22em] uppercase text-[#FFE600] whitespace-nowrap">
                FRAME 14 · CHARILI
              </span>
              <span className="w-4 h-px bg-[#FFE600]/75" />
            </div>
          </div>
        </motion.div>
      </div>

      {/* Editorial Developing Reveal Caption Below Filmstrip */}
      <div className="h-10 mt-8 sm:mt-10 flex items-center justify-center px-6">
        <motion.p
          initial={{ opacity: 0, y: 8 }}
          animate={{
            opacity: phase === 'developing' ? 1 : 0,
            y: phase === 'developing' ? 0 : isExpanding ? -6 : 8,
          }}
          transition={{ duration: 0.26, ease: [0.22, 1, 0.36, 1] }}
          className="archival-mono text-xs sm:text-sm font-bold tracking-[0.26em] uppercase text-[#FFFFFF] text-center whitespace-nowrap"
        >
          {t('CHARILI — ARCHIVO VISUAL', 'CHARILI — VISUAL ARCHIVE')}
        </motion.p>
      </div>
    </motion.div>
  );
}
