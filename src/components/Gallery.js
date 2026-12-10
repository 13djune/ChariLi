import React, { useState, useEffect, useMemo, useCallback } from 'react';
import { createPortal } from 'react-dom';
import { motion, AnimatePresence, useMotionValue, useSpring } from 'framer-motion';
import { Icon } from '@iconify/react';
import '../index.css';
import { ASSETS } from '../constants/assets';
import RevealOnScroll from './RevealOnScroll';
import { BarcodeTag, HandDrawnCircleSvg, PaperclipSvg } from './ArchivalAccents';
import { useLanguage } from '../context/LanguageContext';

const ALBUM_CATEGORY_IDS = ['all', 'bts', 'analog', 'portrait'];

function buildPhotoMeta(src, index) {
  const filename = src.split('/').pop() || '';
  const frame = `${String(index + 1).padStart(2, '0')}A`;

  if (filename.startsWith('Negative0-')) {
    return {
      categoryId: 'analog',
      rollTitleEs: 'Negativo 35mm · Archivo Personal',
      rollTitleEn: '35mm Negative · Personal Archive',
      camera: 'Canon AE-1 · 50mm f/1.8',
      stockEs: 'Ilford HP5 Plus 400 · Escáner de negativos',
      stockEn: 'Ilford HP5 Plus 400 · Negative scan',
      location: 'Madrid',
      frame,
    };
  }

  if (filename.startsWith('IMG_')) {
    return {
      categoryId: 'bts',
      rollTitleEs: 'Rodaje en Set · Behind The Scenes',
      rollTitleEn: 'On Set · Behind The Scenes',
      camera: 'Canon EOS R · 35mm f/1.8',
      stockEs: 'Digital · ISO 800 · 1/250s',
      stockEn: 'Digital · ISO 800 · 1/250s',
      location: 'Madrid',
      frame,
    };
  }

  if (filename.startsWith('0000')) {
    return {
      categoryId: 'analog',
      rollTitleEs: 'Carrete Caducado 35mm',
      rollTitleEn: 'Expired 35mm Film Roll',
      camera: 'Olympus Mju-II · 35mm f/2.8',
      stockEs: 'Kodak Gold 200 · Película caducada',
      stockEn: 'Kodak Gold 200 · Expired film',
      location: 'Axarquía / Madrid',
      frame,
    };
  }

  if (filename.startsWith('0265') || filename.startsWith('0266') || filename.startsWith('0069') || filename.startsWith('0070')) {
    return {
      categoryId: 'portrait',
      rollTitleEs: 'Serie Retrato · Luz Natural',
      rollTitleEn: 'Portrait Series · Natural Light',
      camera: 'Olympus Mju-II · 35mm',
      stockEs: 'Kodak Portra 400 · ISO 400',
      stockEn: 'Kodak Portra 400 · ISO 400',
      location: 'Málaga / Madrid',
      frame,
    };
  }

  if (filename.startsWith('863') || filename.startsWith('907') || filename.startsWith('941') || filename.startsWith('944')) {
    return {
      categoryId: 'bts',
      rollTitleEs: 'Foto Fija & BTS · Videoclips',
      rollTitleEn: 'Stills & BTS · Music Videos',
      camera: 'Contax T2 · 38mm f/2.8',
      stockEs: 'CineStill 800T · ISO 800',
      stockEn: 'CineStill 800T · ISO 800',
      location: 'Film Set',
      frame,
    };
  }

  if (filename.startsWith('284') || filename.startsWith('285') || filename.startsWith('083')) {
    return {
      categoryId: 'portrait',
      rollTitleEs: 'Retratos Cotidianos · 35mm',
      rollTitleEn: 'Everyday Portraits · 35mm',
      camera: 'Canon AE-1 · 50mm f/1.8',
      stockEs: 'Kodak ColorPlus 200 · ISO 200',
      stockEn: 'Kodak ColorPlus 200 · ISO 200',
      location: 'Torre del Mar',
      frame,
    };
  }

  return {
    categoryId: 'analog',
    rollTitleEs: 'Carrete 35mm · Diarios de Luz',
    rollTitleEn: '35mm Roll · Light Diaries',
    camera: 'Olympus Mju-II · 35mm',
    stockEs: 'Fujifilm Superia 400 · ISO 400',
    stockEn: 'Fujifilm Superia 400 · ISO 400',
    location: 'Chari Li Archive',
    frame,
  };
}

const ALL_IMAGES = ASSETS.GALLERY.map((src, i) => {
  const sm = ASSETS.GALLERY_SM?.[i] || ASSETS.GALLERY_THUMBS?.[i] || src;
  const thumb = ASSETS.GALLERY_THUMBS?.[i] || src;
  const meta = buildPhotoMeta(src, i);
  return {
    id: i,
    src,
    sm,
    thumb,
    srcSet: `${sm} 180w, ${thumb} 300w`,
    lightboxSrcSet: `${thumb} 300w, ${src} 1400w`,
    title: meta.rollTitleEs,
    ...meta,
  };
});

const SPRING_CONFIG = { stiffness: 240, damping: 18, mass: 0.55 };

const GalleryItem = React.memo(({ img, idx, onSelect }) => {
  const { lang, t } = useLanguage();
  const rollTitle = lang === 'en' ? img.rollTitleEn : img.rollTitleEs;
  const [useFullFallback, setUseFullFallback] = useState(false);
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const rotate = useMotionValue(0);
  const scale = useMotionValue(1);

  const springX = useSpring(x, SPRING_CONFIG);
  const springY = useSpring(y, SPRING_CONFIG);
  const springRotate = useSpring(rotate, SPRING_CONFIG);
  const springScale = useSpring(scale, { stiffness: 260, damping: 20 });

  const handleMouseMove = (e) => {
    if (window.innerWidth < 768) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const relX = (e.clientX - rect.left) / rect.width - 0.5;
    const relY = (e.clientY - rect.top) / rect.height - 0.5;

    x.set(relX * 16);
    y.set(relY * 16);
    rotate.set(relX * 8);
    scale.set(1.08);
  };

  const handleMouseEnter = () => {
    if (window.innerWidth < 768) return;
    scale.set(1.08);
  };

  const handleMouseLeave = () => {
    x.set(0);
    y.set(0);
    rotate.set(0);
    scale.set(1);
  };

  return (
    <motion.button
      type="button"
      layout="position"
      initial={{ opacity: 0, scale: 0.94 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 0.94 }}
      transition={{ duration: 0.24, delay: Math.min((idx % 12) * 0.02, 0.2), ease: [0.22, 1, 0.36, 1] }}
      onClick={() => onSelect(idx)}
      aria-label={t(`Abrir ${rollTitle} (${img.frame}) en visor`, `Open ${rollTitle} (${img.frame}) in viewer`)}
      className="media group cursor-pointer relative hover:z-20 focus-visible:z-20 w-full aspect-square snap-center p-0 m-0 border-0 bg-transparent text-left focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#111111] dark:focus-visible:outline-[#FFE600] rounded-lg"
    >
      <motion.div
        className="w-full h-full rounded-lg bg-text/10 overflow-hidden border border-[#111111]/30 dark:border-[#E5E5E5]/35 group-hover:border-[#111111] dark:group-hover:border-[#FFE600] shadow-[2px_3px_0_rgba(0,0,0,0.16)] group-hover:shadow-[0_0_18px_rgba(255,230,0,0.3)] transition-[border-color,box-shadow] duration-200 relative"
        onMouseMove={handleMouseMove}
        onMouseEnter={handleMouseEnter}
        onMouseLeave={handleMouseLeave}
        style={{
          x: springX,
          y: springY,
          rotate: springRotate,
          scale: springScale,
          willChange: 'transform',
        }}
      >
        <img
          src={useFullFallback ? img.src : img.thumb}
          srcSet={useFullFallback ? undefined : img.srcSet}
          sizes="(max-width: 640px) 30vw, (max-width: 768px) 22vw, (max-width: 1024px) 16vw, 140px"
          alt={`${rollTitle} — ${img.frame}`}
          width={300}
          height={300}
          loading={idx < 16 ? 'eager' : 'lazy'}
          decoding="async"
          onError={() => {
            if (!useFullFallback) setUseFullFallback(true);
          }}
          className="w-full h-full object-cover pointer-events-none select-none transition-transform duration-300 group-hover:scale-105"
        />

        {/* Overlay sutil con contraste WCAG AAA */}
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-t from-[#000000]/95 via-[#000000]/45 to-transparent opacity-0 group-hover:opacity-100 group-focus-visible:opacity-100 transition-opacity duration-200 flex flex-col justify-end p-2 pointer-events-none"
        >
          <span className="archival-mono text-[10px] text-[#FFE600] font-bold leading-none tracking-wider uppercase mb-0.5">
            {img.frame}
          </span>
          <span className="font-bodySemiBold text-[11px] leading-tight text-[#FFFFFF] line-clamp-2">
            {rollTitle}
          </span>
        </div>
      </motion.div>
    </motion.button>
  );
});

export default function Gallery() {
  const { lang, t } = useLanguage();
  const [activeCategory, setActiveCategory] = useState('all');
  const [selectedIndex, setSelectedIndex] = useState(null);

  const categoryLabels = useMemo(
    () => ({
      all: t('Todo', 'All'),
      bts: t('Rodajes / BTS', 'Shoots / BTS'),
      analog: t('Analógico 35mm', '35mm Film'),
      portrait: t('Retrato', 'Portrait'),
    }),
    [t]
  );

  const categoryCounts = useMemo(() => {
    const counts = { all: ALL_IMAGES.length };
    ALBUM_CATEGORY_IDS.slice(1).forEach((cat) => {
      counts[cat] = ALL_IMAGES.filter((img) => img.categoryId === cat).length;
    });
    return counts;
  }, []);

  const filteredImages = useMemo(() => {
    if (activeCategory === 'all') return ALL_IMAGES;
    return ALL_IMAGES.filter((img) => img.categoryId === activeCategory);
  }, [activeCategory]);

  // Reset open lightbox if filter changes
  const handleCategoryChange = (category) => {
    setSelectedIndex(null);
    setActiveCategory(category);
  };

  // Preload full-resolution image and neighbors when lightbox opens
  useEffect(() => {
    if (selectedIndex === null || filteredImages.length === 0) return;
    const len = filteredImages.length;
    const indicesToPreload = [
      selectedIndex,
      (selectedIndex + 1) % len,
      (selectedIndex - 1 + len) % len,
    ];
    indicesToPreload.forEach((i) => {
      const preloadImg = new Image();
      preloadImg.decoding = 'async';
      preloadImg.src = filteredImages[i].src;
    });
  }, [selectedIndex, filteredImages]);

  const handlePrev = useCallback(() => {
    setSelectedIndex((prev) =>
      prev === null ? null : prev > 0 ? prev - 1 : filteredImages.length - 1
    );
  }, [filteredImages.length]);

  const handleNext = useCallback(() => {
    setSelectedIndex((prev) =>
      prev === null ? null : prev < filteredImages.length - 1 ? prev + 1 : 0
    );
  }, [filteredImages.length]);

  useEffect(() => {
    if (selectedIndex === null) return;
    const handleKeyDown = (e) => {
      if (e.key === 'ArrowLeft') handlePrev();
      if (e.key === 'ArrowRight') handleNext();
      if (e.key === 'Escape') setSelectedIndex(null);
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [selectedIndex, handlePrev, handleNext]);

  const activePhoto = selectedIndex !== null ? filteredImages[selectedIndex] : null;

  return (
    <RevealOnScroll
      as="section"
      id="mi-album"
      distance={36}
      duration={650}
      threshold={0.08}
      className="mwg_effect000 max-w-6xl mx-auto my-14 md:my-28 px-4 sm:px-6 md:px-10 scroll-mt-20"
    >
      <div className="header flex flex-col items-center text-center mb-8">
        <p className="archival-mono text-xs font-semibold tracking-[0.2em] uppercase text-[#33333D] dark:text-[#E5E5E5] mb-2">
          {t('Diario visual · 35mm & Digital', 'Visual diary · 35mm & Digital')}
        </p>
        <div className="relative inline-flex items-center justify-center px-8 py-2 mb-2">
          <HandDrawnCircleSvg className="absolute inset-0 w-full h-full text-primary" />
          <RevealOnScroll as="h2" delay={40} distance={22} className="relative z-10 text-3xl sm:text-4xl font-heading font-bold text-text">
            {t('Mi álbum', 'My album')}
          </RevealOnScroll>
        </div>
        <RevealOnScroll
          as="p"
          delay={120}
          distance={22}
          className="text-[#33333D] dark:text-[#E5E5E5] font-body text-[15px] sm:text-base max-w-xl leading-relaxed px-2"
        >
          {lang === 'en' ? (
            <>
              A personal corner of <strong>stray frames</strong> and <strong>everyday fragments</strong>. Unscripted photos in no fixed order, kept simply for their <strong>light</strong>, <strong>color</strong>, or the urge to <strong>look twice</strong>.
            </>
          ) : (
            <>
              Un rincón personal de <strong>disparos sueltos</strong> y <strong>retales cotidianos</strong>. Fotos sin guion ni orden fijo, guardadas simplemente por <strong>la luz</strong>, <strong>el color</strong> o las ganas de <strong>mirar dos veces</strong>.
            </>
          )}
        </RevealOnScroll>

        {/* Filtros rápidos de Mesa de Luz */}
        <div
          role="group"
          aria-label={t('Filtrar fotografías de Mi álbum', 'Filter photos in My album')}
          className="flex flex-wrap items-center justify-center gap-2 mt-6"
        >
          {ALBUM_CATEGORY_IDS.map((categoryId) => {
            const isActive = activeCategory === categoryId;
            return (
              <button
                key={categoryId}
                type="button"
                onClick={() => handleCategoryChange(categoryId)}
                aria-pressed={isActive}
                className={`inline-flex items-center gap-2 px-4 py-2 min-h-[42px] rounded-full border text-sm font-heading tracking-wide whitespace-nowrap shrink-0 cursor-pointer transition-all duration-200 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#111111] dark:focus-visible:outline-[#FFE600] active:scale-95 ${
                  isActive
                    ? 'bg-[#111111] text-[#FFFFFF] border-[#111111] dark:bg-[#FFE600] dark:text-[#000000] dark:border-[#FFE600] shadow-[0_3px_0_var(--text-color)] -translate-y-0.5'
                    : 'bg-background text-[#111111] border-[#111111] hover:bg-[#111111] hover:text-[#FFFFFF] active:bg-[#111111] active:text-[#FFFFFF] dark:text-[#FFFFFF] dark:border-[#E5E5E5] dark:hover:bg-[#FFE600] dark:hover:text-[#000000] dark:hover:border-[#FFE600] dark:active:bg-[#FFFFFF] dark:active:text-[#000000]'
                }`}
              >
                <span>{categoryLabels[categoryId]}</span>
                <span className="archival-mono text-xs tabular-nums font-bold">
                  {categoryCounts[categoryId]}
                </span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Mesa de luz analógica (Light Table Container) */}
      <div className="relative archival-binder-sheet p-3 sm:p-5 md:p-7 max-w-[1200px] mx-auto w-full dark:shadow-[inset_0_0_48px_rgba(255,230,0,0.06),6px_7px_0_rgba(255,255,255,0.16)]">
        <span className="tape-strip tape-tl hidden sm:block" aria-hidden="true" />
        <span className="tape-strip tape-tr hidden sm:block" aria-hidden="true" />
        <PaperclipSvg className="w-6 h-12 text-[#111111] dark:text-[#FFE600] absolute -top-6 right-10 hidden md:block z-30 rotate-6" />

        {/* Cabecera del archivo de fotos */}
        <div className="flex flex-wrap items-center justify-between gap-2 pb-3 mb-4 border-b border-dashed border-[#33333D] dark:border-[#D4D4DC] text-[#33333D] dark:text-[#E5E5E5]">
          <div className="flex flex-wrap items-center gap-2 text-xs archival-mono tabular-nums font-semibold">
            <span className="font-bold text-text">{categoryLabels[activeCategory]}</span>
            <span aria-hidden="true">·</span>
            <span>
              {filteredImages.length} {t('fotos', 'photos')}
            </span>
            <span aria-hidden="true" className="hidden sm:inline">·</span>
            <span className="hidden sm:inline">
              {t('Pulsa cualquier foto para ampliarla', 'Click any photo to enlarge')}
            </span>
          </div>
          <BarcodeTag code="ALBUM-35MM" />
        </div>

        <div className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-6 lg:grid-cols-8 gap-2.5 md:gap-3.5 p-1 sm:p-2 w-full">
          <AnimatePresence mode="popLayout">
            {filteredImages.map((img, idx) => (
              <GalleryItem
                key={img.id}
                img={img}
                idx={idx}
                onSelect={setSelectedIndex}
              />
            ))}
          </AnimatePresence>
        </div>
      </div>

      {/* Lightbox Modal limpio con navegación y ficha técnica */}
      {activePhoto &&
        createPortal(
          <AnimatePresence>
            <motion.div
              key="gallery-lightbox"
              role="dialog"
              aria-modal="true"
              aria-label={t(
                `Visor de fotografía: ${activePhoto.rollTitleEs}`,
                `Photo viewer: ${activePhoto.rollTitleEn}`
              )}
              className="modal-backdrop-lightbox !bg-[#000000]/95 px-4 py-6"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
              onClick={() => setSelectedIndex(null)}
            >
              <button
                type="button"
                className="nav-button nav-left"
                onClick={(e) => {
                  e.stopPropagation();
                  handlePrev();
                }}
                aria-label={t('Foto anterior', 'Previous photo')}
              >
                <Icon icon="material-symbols:chevron-left-rounded" width="28" height="28" aria-hidden="true" />
              </button>

              <motion.div
                key={activePhoto.id}
                initial={{ opacity: 0, scale: 0.96, y: 8 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.96 }}
                transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
                className="relative flex flex-col items-center max-w-4xl w-full max-h-[90vh]"
                onClick={(e) => e.stopPropagation()}
              >
                <div className="relative overflow-hidden rounded-xl border border-[#E5E5E5]/35 bg-[#000000] shadow-2xl">
                  <img
                    decoding="async"
                    src={activePhoto.src}
                    srcSet={activePhoto.lightboxSrcSet}
                    sizes="90vw"
                    alt={`${lang === 'en' ? activePhoto.rollTitleEn : activePhoto.rollTitleEs} — ${activePhoto.frame}`}
                    className="max-w-full max-h-[72vh] w-auto object-contain block"
                  />
                </div>

                {/* Barra de metadatos técnicos de la foto */}
                <div className="w-full max-w-3xl mt-4 px-4 py-3.5 rounded-xl bg-[#0A0A0E] border border-[#E5E5E5]/35 text-[#FFFFFF] flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2.5">
                  <div className="flex flex-col gap-1 text-left">
                    <div className="flex flex-wrap items-baseline gap-2">
                      <span className="archival-mono text-xs text-[#FFE600] font-bold tabular-nums">
                        {activePhoto.frame}
                      </span>
                      <h3 className="font-heading text-base sm:text-lg tracking-wide text-[#FFFFFF]">
                        {lang === 'en' ? activePhoto.rollTitleEn : activePhoto.rollTitleEs}
                      </h3>
                    </div>
                    <p className="font-body text-xs sm:text-sm text-[#E5E5E5] flex flex-wrap items-center gap-x-2 gap-y-0.5">
                      <span>{categoryLabels[activePhoto.categoryId]}</span>
                      <span aria-hidden="true">·</span>
                      <span>{activePhoto.camera}</span>
                      <span aria-hidden="true">·</span>
                      <span>{lang === 'en' ? activePhoto.stockEn : activePhoto.stockEs}</span>
                    </p>
                  </div>

                  <div className="archival-mono text-xs text-[#E5E5E5] font-semibold tabular-nums shrink-0 flex items-center gap-3">
                    <span className="text-[#FFE600]">
                      {String(selectedIndex + 1).padStart(2, '0')} / {String(filteredImages.length).padStart(2, '0')}
                    </span>
                    <span className="hidden md:inline text-xs text-[#E5E5E5]">
                      ← → · Esc
                    </span>
                  </div>
                </div>
              </motion.div>

              <button
                type="button"
                className="nav-button nav-right"
                onClick={(e) => {
                  e.stopPropagation();
                  handleNext();
                }}
                aria-label={t('Foto siguiente', 'Next photo')}
              >
                <Icon icon="material-symbols:chevron-right-rounded" width="28" height="28" aria-hidden="true" />
              </button>

              <button
                type="button"
                className="nav-button nav-close"
                onClick={() => setSelectedIndex(null)}
                aria-label={t('Cerrar visor', 'Close viewer')}
              >
                <Icon icon="material-symbols:close-rounded" width="24" height="24" aria-hidden="true" />
              </button>
            </motion.div>
          </AnimatePresence>,
          document.body
        )}
    </RevealOnScroll>
  );
}
