import '../index.css';
import Modal from 'react-modal';
import React, { useCallback, useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import FancyButton from '../components/FancyButton';
import { ProjectMediaSkeleton } from '../components/ProjectCardSkeleton';
import { Icon } from '@iconify/react';
import { useLanguage } from '../context/LanguageContext';

Modal.setAppElement('#root');

function isYouTubeLink(url) {
  if (!url) return false;
  return url.includes('youtube.com/watch') || url.includes('youtu.be/');
}

const ProjectSlider = React.memo(function ProjectSlider({
  project,
  index = 0,
  onImageClick,
  onPlayVideo,
  activeCategory = 'all',
  categoryLabelMap = {},
  onCategoryClick,
}) {
  const { t } = useLanguage();
  const [modalData, setModalData] = useState(null);
  const [isDraggingState, setIsDraggingState] = useState(false);
  const [loadedMediaMap, setLoadedMediaMap] = useState({});
  const [fallbackMediaMap, setFallbackMediaMap] = useState({});
  const wrapperRef = useRef(null);
  const scrollRef = useRef(null);
  const hasDraggedRef = useRef(false);
  const isInViewportRef = useRef(index < 2);

  const mediaCount = project.media?.length || 0;
  const useMarquee = mediaCount >= 4;
  const hasEmbeddedVideo = isYouTubeLink(project.link);

  const markMediaLoaded = useCallback((mediaKey) => {
    setLoadedMediaMap((prev) => (prev[mediaKey] ? prev : { ...prev, [mediaKey]: true }));
  }, []);

  const markMediaFallback = useCallback((mediaKey) => {
    setFallbackMediaMap((prev) => (prev[mediaKey] ? prev : { ...prev, [mediaKey]: true }));
    setLoadedMediaMap((prev) => (prev[mediaKey] ? prev : { ...prev, [mediaKey]: true }));
  }, []);

  const openInfoModal = () => setModalData(project);
  const closeModal = () => setModalData(null);

  // Observe viewport visibility to pause off-screen rAF loops only (never blocks image rendering)
  useEffect(() => {
    const node = wrapperRef.current;
    if (!node || typeof IntersectionObserver === 'undefined') {
      isInViewportRef.current = true;
      return;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        isInViewportRef.current = entry.isIntersecting;
      },
      { rootMargin: '350px 0px' }
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  // Only run infinite marquee auto-scroll & drag physics when project has 4+ media items
  useEffect(() => {
    if (!useMarquee) return;
    const el = scrollRef.current;
    if (!el) return;

    let isDown = false;
    let startX = 0;
    let startY = 0;
    let lastX = 0;
    let totalMoved = 0;
    let velocity = 0;
    let autoScrollId = null;
    let inertiaId = null;
    let isPaused = false;

    const normalizeScroll = () => {
      const halfWidth = el.scrollWidth / 2;
      if (halfWidth <= 0) return;
      if (el.scrollLeft >= halfWidth) {
        el.scrollLeft -= halfWidth;
      } else if (el.scrollLeft <= 0) {
        el.scrollLeft += halfWidth;
      }
    };

    const autoScroll = () => {
      if (isInViewportRef.current && !isPaused && !isDown && Math.abs(velocity) <= 0.15) {
        el.scrollLeft += 0.55;
        normalizeScroll();
      }
      autoScrollId = requestAnimationFrame(autoScroll);
    };
    autoScrollId = requestAnimationFrame(autoScroll);

    const stopInertia = () => {
      if (inertiaId) {
        cancelAnimationFrame(inertiaId);
        inertiaId = null;
      }
      velocity = 0;
    };

    const runInertia = () => {
      if (!isDown && Math.abs(velocity) > 0.15) {
        el.scrollLeft -= velocity;
        normalizeScroll();
        velocity *= 0.94;
        inertiaId = requestAnimationFrame(runInertia);
      } else {
        velocity = 0;
        inertiaId = null;
      }
    };

    const onMouseDown = (e) => {
      if (e.button !== 0) return;
      stopInertia();
      isDown = true;
      hasDraggedRef.current = false;
      totalMoved = 0;
      startX = e.clientX;
      lastX = e.clientX;
      normalizeScroll();
    };

    const onMouseMove = (e) => {
      if (!isDown) return;
      const delta = e.clientX - lastX;
      lastX = e.clientX;
      totalMoved += Math.abs(delta);

      if (totalMoved > 6 || Math.abs(e.clientX - startX) > 6) {
        if (!hasDraggedRef.current) {
          hasDraggedRef.current = true;
          setIsDraggingState(true);
          el.classList.add('dragging');
        }
      }

      if (hasDraggedRef.current) {
        e.preventDefault();
        el.scrollLeft -= delta;
        normalizeScroll();
        velocity = velocity * 0.35 + delta * 0.65;
      }
    };

    const onMouseUp = () => {
      if (!isDown) return;
      isDown = false;
      el.classList.remove('dragging');
      setIsDraggingState(false);

      if (hasDraggedRef.current) {
        stopInertia();
        inertiaId = requestAnimationFrame(runInertia);
        setTimeout(() => {
          hasDraggedRef.current = false;
        }, 80);
      }
    };

    const onTouchStart = (e) => {
      if (!e.touches || e.touches.length === 0) return;
      stopInertia();
      isPaused = true;
      isDown = true;
      hasDraggedRef.current = false;
      totalMoved = 0;
      startX = e.touches[0].clientX;
      startY = e.touches[0].clientY;
      lastX = startX;
      normalizeScroll();
    };

    const onTouchMove = (e) => {
      if (!isDown || !e.touches || e.touches.length === 0) return;
      const currentX = e.touches[0].clientX;
      const currentY = e.touches[0].clientY;
      const deltaX = currentX - lastX;
      const totalDeltaX = Math.abs(currentX - startX);
      const totalDeltaY = Math.abs(currentY - startY);
      lastX = currentX;
      totalMoved += Math.abs(deltaX);

      if (totalDeltaX > 6 && totalDeltaX > totalDeltaY) {
        hasDraggedRef.current = true;
        setIsDraggingState(true);
        el.scrollLeft -= deltaX;
        normalizeScroll();
        velocity = velocity * 0.35 + deltaX * 0.65;
      }
    };

    const onTouchEnd = () => {
      isDown = false;
      setIsDraggingState(false);
      if (hasDraggedRef.current) {
        inertiaId = requestAnimationFrame(runInertia);
        setTimeout(() => {
          hasDraggedRef.current = false;
          isPaused = false;
        }, 120);
      } else {
        isPaused = false;
      }
    };

    const onClickCapture = (e) => {
      if (hasDraggedRef.current) {
        e.preventDefault();
        e.stopPropagation();
      }
    };

    const pause = () => {
      isPaused = true;
    };
    const resume = () => {
      if (!isDown) isPaused = false;
    };

    el.addEventListener('mousedown', onMouseDown);
    window.addEventListener('mousemove', onMouseMove);
    window.addEventListener('mouseup', onMouseUp);
    el.addEventListener('click', onClickCapture, true);
    el.addEventListener('mouseenter', pause);
    el.addEventListener('mouseleave', resume);
    el.addEventListener('touchstart', onTouchStart, { passive: true });
    el.addEventListener('touchmove', onTouchMove, { passive: true });
    el.addEventListener('touchend', onTouchEnd);

    return () => {
      cancelAnimationFrame(autoScrollId);
      stopInertia();
      el.removeEventListener('mousedown', onMouseDown);
      window.removeEventListener('mousemove', onMouseMove);
      window.removeEventListener('mouseup', onMouseUp);
      el.removeEventListener('click', onClickCapture, true);
      el.removeEventListener('mouseenter', pause);
      el.removeEventListener('mouseleave', resume);
      el.removeEventListener('touchstart', onTouchStart);
      el.removeEventListener('touchmove', onTouchMove);
      el.removeEventListener('touchend', onTouchEnd);
    };
  }, [useMarquee]);

  const handleImageButtonClick = (e, media) => {
    if (hasDraggedRef.current) {
      e.preventDefault();
      e.stopPropagation();
      return;
    }
    const imageIndex = project.media
      .filter((item) => item.type === 'image')
      .findIndex((item) => item.src === media.src);
    onImageClick(project.media, imageIndex);
  };

  // Reusable editorial media tile renderer (always mounts real original asset with automatic fallback)
  const renderImageTile = (media, i, { containerClassName, sizesAttr, isMarqueeItem = false }) => {
    const mediaKey = media.thumb || media.src;
    const isMediaLoaded = !!loadedMediaMap[mediaKey];
    const useOriginalFallback = !!fallbackMediaMap[mediaKey];

    return (
      <button
        type="button"
        onClick={(e) => handleImageButtonClick(e, media)}
        onDragStart={(e) => e.preventDefault()}
        className={`p-0 m-0 border border-[#111111] dark:border-[#E5E5E5] bg-text/10 relative block group rounded-[12px] overflow-hidden shadow-[4px_5px_0_var(--text-color)] hover:shadow-[7px_8px_0_var(--primary-color)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#111111] dark:focus-visible:outline-[#FFE600] transition-[transform,box-shadow] duration-200 ease-out w-full ${
          isMarqueeItem
            ? isDraggingState
              ? 'cursor-grabbing scale-[0.98]'
              : 'cursor-grab active:scale-95'
            : 'cursor-pointer active:scale-[0.99]'
        }`}
        aria-label={t(
          `Ver ${project.title} imagen ${(i % project.media.length) + 1} en pantalla completa`,
          `View ${project.title} image ${(i % project.media.length) + 1} fullscreen`
        )}
      >
        <div className={`relative bg-text/10 overflow-hidden ${containerClassName}`}>
          {/* Skeleton Shimmer State while image is loading */}
          {!isMediaLoaded && (
            <div
              aria-hidden="true"
              className="absolute inset-0 z-0 pointer-events-none"
            >
              <ProjectMediaSkeleton className="w-full h-full" />
            </div>
          )}

          <img
            ref={(el) => {
              if (el && el.complete && el.naturalWidth > 0 && !loadedMediaMap[mediaKey]) {
                markMediaLoaded(mediaKey);
              }
            }}
            decoding="async"
            src={useOriginalFallback ? media.src : (media.thumb || media.src)}
            srcSet={useOriginalFallback ? undefined : (isMarqueeItem ? media.srcSet : media.fullSrcSet)}
            sizes={sizesAttr}
            alt={`${project.title} ${(i % project.media.length) + 1}`}
            width={450}
            height={400}
            onLoad={() => markMediaLoaded(mediaKey)}
            onError={() => markMediaFallback(mediaKey)}
            className={`relative z-10 w-full h-full object-cover transition-transform duration-500 ease-out select-none pointer-events-none ${
              isDraggingState ? '' : 'group-hover:scale-105'
            }`}
            draggable={false}
          />

          <div
            className={`absolute inset-0 z-20 bg-gradient-to-t from-black/55 via-transparent to-transparent transition-opacity duration-300 pointer-events-none ${
              isDraggingState ? 'opacity-0' : 'opacity-60 group-hover:opacity-100'
            }`}
          />

          {/* High-contrast WCAG AAA circular icon button (no "Ampliar" label) */}
          <span
            aria-hidden="true"
            className={`absolute bottom-3 right-3 z-30 inline-flex items-center justify-center w-10 h-10 rounded-full bg-[#000000] text-[#FFE600] border-2 border-[#FFE600] ring-2 ring-[#000000] shadow-[0_4px_16px_rgba(0,0,0,0.85)] transition-all duration-300 pointer-events-none ${
              isDraggingState
                ? 'opacity-75 scale-95'
                : 'opacity-100 group-hover:bg-[#FFE600] group-hover:text-[#000000] group-hover:border-[#000000] group-hover:ring-[#FFE600] group-hover:scale-105 group-focus-visible:bg-[#FFE600] group-focus-visible:text-[#000000] group-focus-visible:border-[#000000] group-focus-visible:ring-[#FFE600] group-focus-visible:scale-105'
            }`}
          >
            <Icon
              icon="material-symbols:open-in-full-rounded"
              width="20"
              height="20"
              className="text-current shrink-0"
            />
          </span>
        </div>
      </button>
    );
  };

  return (
    <div ref={wrapperRef} className="space-y-6 w-full">
      <div key={project.id} className="relative">
        {/* Cabecera Editorial del Proyecto (sin numeración) */}
        <div className="flex flex-col lg:flex-row lg:justify-between lg:items-start gap-4 mb-4">
          <div className="flex flex-col gap-2.5 min-w-0">
            <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
              <motion.h2
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.26, delay: Math.min(index * 0.04, 0.18), ease: [0.22, 1, 0.36, 1] }}
                className="text-2xl sm:text-3xl font-heading text-text tracking-tight"
              >
                {project.title}
              </motion.h2>
            </div>

            {/* Línea limpia de metadatos editoriales (Año · Formato · Rol · Mención) — WCAG AAA */}
            <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-sm sm:text-[15px] font-body text-[#33333D] dark:text-[#E5E5E5] leading-snug">
              <span className="archival-mono text-xs sm:text-sm font-bold text-text tabular-nums">
                {project.year}
              </span>
              {project.format && (
                <>
                  <span aria-hidden="true" className="text-[#33333D] dark:text-[#E5E5E5]">·</span>
                  <span>{project.format}</span>
                </>
              )}
              {project.role && (
                <>
                  <span aria-hidden="true" className="text-[#33333D] dark:text-[#E5E5E5]">·</span>
                  <span className="text-text font-bodySemiBold">{project.role}</span>
                </>
              )}
              {project.mention && (
                <>
                  <span aria-hidden="true" className="text-[#33333D] dark:text-[#E5E5E5]">·</span>
                  <span className="inline-flex items-center gap-1 font-bodyBold text-text">
                    <span aria-hidden="true" className="text-primary">★</span>
                    {project.mention}
                  </span>
                </>
              )}
            </div>

            {/* Botones interactivos de filtro por categoría (WCAG AAA) */}
            {project.categories?.length > 0 && (
              <motion.ul
                initial={{ opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.24, delay: Math.min(index * 0.04 + 0.04, 0.22), ease: [0.22, 1, 0.36, 1] }}
                role="list"
                aria-label={t(`Categorías de ${project.title}`, `${project.title} categories`)}
                className="flex flex-wrap items-center gap-2 list-none p-0 m-0 pt-1"
              >
                {project.categories.map((category) => {
                  const isSelected = activeCategory === category;
                  const displayLabel = categoryLabelMap[category] || category;
                  return (
                    <li key={category}>
                      <button
                        type="button"
                        onClick={() => onCategoryClick?.(category)}
                        aria-pressed={isSelected}
                        title={
                          isSelected
                            ? t(`Quitar filtro de ${displayLabel}`, `Remove ${displayLabel} filter`)
                            : t(`Filtrar proyectos por ${displayLabel}`, `Filter projects by ${displayLabel}`)
                        }
                        className={`inline-flex items-center px-3.5 py-1.5 rounded-full text-xs font-bodyBold tracking-wide border transition-all duration-200 whitespace-nowrap cursor-pointer focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#111111] dark:focus-visible:outline-[#FFE600] ${
                          isSelected
                            ? 'bg-[#111111] text-[#FFFFFF] border-[#111111] dark:bg-[#FFE600] dark:text-[#000000] dark:border-[#FFE600] shadow-[0_2px_0_var(--text-color)]'
                            : 'bg-background text-[#111111] border-[#111111] hover:bg-[#111111] hover:text-[#FFFFFF] hover:border-[#111111] active:bg-[#111111] active:text-[#FFFFFF] dark:text-[#FFFFFF] dark:border-[#FFE600] dark:hover:bg-[#FFE600] dark:hover:text-[#000000] dark:active:bg-[#FFFFFF] dark:active:text-[#000000]'
                        }`}
                      >
                        {displayLabel}
                      </button>
                    </li>
                  );
                })}
              </motion.ul>
            )}
          </div>

          {/* Acciones del proyecto: Reproducir vídeo en modal + Más info */}
          <motion.div
            initial={{ opacity: 0, scale: 0.94, y: 6 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 0.26, delay: Math.min(index * 0.04 + 0.06, 0.24), ease: [0.22, 1, 0.36, 1] }}
            className="flex flex-wrap items-center gap-3 shrink-0"
          >
            {hasEmbeddedVideo && (
              <button
                type="button"
                onClick={() => onPlayVideo?.(project)}
                className="inline-flex items-center justify-center gap-2 px-5 h-11 md:h-12 rounded-full border-2 border-[#111111] bg-primary text-[#000000] hover:bg-[#111111] hover:text-[#FFFFFF] hover:border-[#111111] dark:border-[#FFE600] dark:hover:bg-[#FFFFFF] dark:hover:text-[#000000] dark:hover:border-[#FFFFFF] active:scale-95 shadow-[3px_3px_0_var(--text-color)] transition-all duration-200 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#111111] dark:focus-visible:outline-[#FFE600] cursor-pointer font-heading text-sm whitespace-nowrap shrink-0"
                aria-label={t(`Reproducir pieza audiovisual de ${project.title}`, `Play video for ${project.title}`)}
              >
                <Icon
                  icon="material-symbols:play-circle-outline-rounded"
                  width="22"
                  height="22"
                  aria-hidden="true"
                />
                <span>{t('Ver vídeo', 'Watch video')}</span>
              </button>
            )}

            <div className="hidden md:flex items-center justify-center">
              <FancyButton
                label={t('Más info', 'More info')}
                icon={
                  <Icon
                    icon="material-symbols:add-circle-outline-rounded"
                    width="24"
                    height="24"
                    className="text-current"
                  />
                }
                onClick={openInfoModal}
              />
            </div>

            <button
              type="button"
              onClick={openInfoModal}
              className="md:hidden inline-flex items-center justify-center gap-2 px-4 h-11 rounded-full border-2 border-[#111111] dark:border-[#FFE600] bg-background text-[#111111] dark:text-[#FFFFFF] hover:bg-[#111111] hover:text-[#FFFFFF] dark:hover:bg-[#FFE600] dark:hover:text-[#000000] active:scale-95 transition-all duration-200 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#111111] dark:focus-visible:outline-[#FFE600] cursor-pointer shrink-0 font-heading text-sm whitespace-nowrap"
              aria-label={t(`Más info sobre ${project.title}`, `More info about ${project.title}`)}
            >
              <Icon
                icon="material-symbols:add-circle-outline-rounded"
                width="20"
                height="20"
                aria-hidden="true"
              />
              <span>{t('Más info', 'More info')}</span>
            </button>
          </motion.div>
        </div>

        {/* Layout Dinámico según número de imágenes (cero huecos vacíos en proyectos con pocas fotos) */}
        {mediaCount === 1 && (
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.32, delay: Math.min(index * 0.04 + 0.08, 0.26), ease: [0.22, 1, 0.36, 1] }}
            className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch py-4"
          >
            <div className="lg:col-span-7 relative">
              <span className="tape-strip tape-top-center" aria-hidden="true" />
              {renderImageTile(project.media[0], 0, {
                containerClassName: 'w-full h-[300px] sm:h-[380px] lg:h-[420px]',
                sizesAttr: '(max-width: 1024px) 92vw, 58vw',
              })}
            </div>

            {/* Tarjeta editorial complementaria para equilibrio visual */}
            <div className="lg:col-span-5 rounded-[12px] border border-[#111111] dark:border-[#E5E5E5] bg-background p-6 sm:p-8 flex flex-col justify-between gap-6 shadow-[4px_5px_0_var(--text-color)]">
              <div className="space-y-4">
                <p className="archival-mono text-xs font-semibold uppercase tracking-[0.2em] text-[#33333D] dark:text-[#E5E5E5] pb-2 border-b border-dashed border-[#33333D] dark:border-[#D4D4DC]">
                  {t('Notas de producción', 'Production notes')} · {project.year}
                </p>
                <div className="space-y-3 text-[15px] sm:text-base font-body text-text leading-relaxed">
                  {Array.isArray(project.description) ? (
                    project.description.map((paragraph, pIdx) => (
                      <p key={pIdx} dangerouslySetInnerHTML={{ __html: paragraph }} />
                    ))
                  ) : (
                    <p dangerouslySetInnerHTML={{ __html: project.description }} />
                  )}
                </div>
                <div className="pt-2 flex flex-wrap gap-2">
                  {project.disciplines?.map((d) => (
                    <span
                      key={d}
                      className="archival-mono text-xs font-semibold text-[#111111] dark:text-[#FFFFFF] border border-[#111111]/60 dark:border-[#FFE600] px-3 py-1 rounded-full"
                    >
                      {d}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </motion.div>
        )}

        {mediaCount === 2 && (
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.32, delay: Math.min(index * 0.04 + 0.08, 0.26), ease: [0.22, 1, 0.36, 1] }}
            className="grid grid-cols-1 md:grid-cols-12 gap-5 sm:gap-6 items-stretch py-4"
          >
            <div className="md:col-span-7 relative">
              <span className="tape-strip tape-top-center" aria-hidden="true" />
              {renderImageTile(project.media[0], 0, {
                containerClassName: 'w-full h-[300px] sm:h-[360px] md:h-[420px]',
                sizesAttr: '(max-width: 768px) 92vw, 58vw',
              })}
            </div>
            <div className="md:col-span-5 relative">
              {renderImageTile(project.media[1], 1, {
                containerClassName: 'w-full h-[300px] sm:h-[360px] md:h-[420px]',
                sizesAttr: '(max-width: 768px) 92vw, 40vw',
              })}
            </div>
          </motion.div>
        )}

        {mediaCount === 3 && (
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.32, delay: Math.min(index * 0.04 + 0.08, 0.26), ease: [0.22, 1, 0.36, 1] }}
            className="grid grid-cols-1 md:grid-cols-12 gap-5 items-stretch py-4"
          >
            <div className="md:col-span-6 relative">
              <span className="tape-strip tape-top-center" aria-hidden="true" />
              {renderImageTile(project.media[0], 0, {
                containerClassName: 'w-full h-[320px] md:h-[430px]',
                sizesAttr: '(max-width: 768px) 92vw, 50vw',
              })}
            </div>
            <div className="md:col-span-6 grid grid-cols-1 sm:grid-cols-2 gap-5 items-stretch">
              {project.media.slice(1, 3).map((media, idx) => (
                <div key={idx + 1} className="relative">
                  {renderImageTile(media, idx + 1, {
                    containerClassName: 'w-full h-[280px] md:h-[430px]',
                    sizesAttr: '(max-width: 640px) 92vw, 25vw',
                  })}
                </div>
              ))}
            </div>
          </motion.div>
        )}

        {useMarquee && (
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.32, delay: Math.min(index * 0.04 + 0.08, 0.26), ease: [0.22, 1, 0.36, 1] }}
            className={`marquee-scroll-wrapper overflow-y-hidden py-5 select-none ${
              isDraggingState ? 'cursor-grabbing' : 'cursor-grab'
            }`}
            ref={scrollRef}
          >
            <div className="marquee-scroll-content">
              {[...project.media, ...project.media].map((media, i) => {
                const mediaKey = media.thumb || media.src;
                const isMediaLoaded = !!loadedMediaMap[mediaKey];
                const tiltClass =
                  i % 2 === 0
                    ? 'md:-rotate-[0.8deg] hover:rotate-0'
                    : 'md:rotate-[0.8deg] hover:rotate-0';

                return (
                  <div
                    key={i}
                    className={`marquee-item relative pt-2 pb-1 transition-transform duration-300 ${tiltClass}`}
                  >
                    {i % 3 === 0 && (
                      <span className="tape-strip tape-top-center" aria-hidden="true" />
                    )}
                    {media.type === 'image' ? (
                      renderImageTile(media, i, {
                        containerClassName: 'w-[280px] sm:w-[320px] md:w-[450px] h-[320px] md:h-[400px]',
                        sizesAttr: '(max-width: 640px) 280px, (max-width: 768px) 320px, 450px',
                        isMarqueeItem: true,
                      })
                    ) : (
                      <div className="relative w-[280px] sm:w-[320px] md:w-[450px] h-[320px] md:h-[400px] overflow-hidden rounded-[12px] bg-secondary border border-[#111111] dark:border-[#E5E5E5] shadow-[4px_5px_0_var(--text-color)]">
                        {!isMediaLoaded && (
                          <div className="absolute inset-0 z-0 pointer-events-none">
                            <ProjectMediaSkeleton className="w-full h-full" />
                          </div>
                        )}
                        <video
                          src={media.src}
                          muted
                          autoPlay
                          loop
                          onLoadedData={() => markMediaLoaded(mediaKey)}
                          onError={() => markMediaLoaded(mediaKey)}
                          className="relative z-10 w-full h-full object-cover pointer-events-none"
                        />
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </motion.div>
        )}
      </div>

      {/* Modal de Ficha / Más Info (WCAG AAA) */}
      <Modal
        isOpen={!!modalData}
        onRequestClose={closeModal}
        shouldCloseOnOverlayClick={true}
        className="relative mx-auto mt-10 mb-10 max-w-5xl w-[95%] bg-background text-text outline-none rounded-[12px] shadow-2xl z-[9999] flex flex-col-reverse md:flex-row overflow-hidden border border-[#111111] dark:border-[#E5E5E5]"
        overlayClassName="fixed inset-0 bg-black/90 backdrop-blur-sm flex justify-center items-start overflow-y-auto z-[9998]"
      >
        <button
          type="button"
          onClick={closeModal}
          className="nav-button nav-close"
          aria-label={t('Cerrar', 'Close')}
        >
          <Icon icon="material-symbols:close-rounded" width="24" height="24" aria-hidden="true" />
        </button>

        {/* Galería (izquierda) */}
        <div className="w-full md:w-1/2 p-6 overflow-y-auto h-auto md:max-h-[85vh] border-b md:border-b-0 md:border-r border-[#33333D] dark:border-[#D4D4DC] custom-scrollbar bg-black/10">
          <div className="flex flex-col gap-6">
            {modalData?.media?.filter((m) => m.type === 'image').slice(0, 1).map((media, i) => {
              const modalMediaKey = `modal-${media.src}`;
              const isModalLoaded = !!loadedMediaMap[modalMediaKey];
              return (
                <div key={i} className="relative min-h-[260px] shadow-lg rounded-xl overflow-hidden bg-text/10">
                  {!isModalLoaded && (
                    <div className="absolute inset-0 z-0">
                      <ProjectMediaSkeleton className="w-full h-full" />
                    </div>
                  )}
                  <img
                    ref={(el) => {
                      if (el && el.complete && el.naturalWidth > 0 && !loadedMediaMap[modalMediaKey]) {
                        markMediaLoaded(modalMediaKey);
                      }
                    }}
                    src={media.src}
                    srcSet={media.fullSrcSet}
                    sizes="(max-width: 768px) 90vw, 480px"
                    alt={`${modalData.title} ${i + 1}`}
                    onLoad={() => markMediaLoaded(modalMediaKey)}
                    onError={() => markMediaLoaded(modalMediaKey)}
                    className="relative z-10 w-full h-auto object-cover"
                    draggable={false}
                    decoding="async"
                  />
                </div>
              );
            })}
          </div>
        </div>

        {/* Info (derecha) */}
        <div className="w-full md:w-1/2 p-8 sm:p-12 overflow-y-auto h-auto md:max-h-[85vh] custom-scrollbar flex flex-col bg-background">
          <h2 className="text-3xl font-heading uppercase tracking-wider mb-1 pr-12 text-text">
            {modalData?.title}
          </h2>
          <p className="archival-mono text-xs font-semibold text-[#33333D] dark:text-[#E5E5E5] mb-6">
            {modalData?.year} · {modalData?.format}
          </p>

          <div className="mb-6 space-y-4 text-[15px] sm:text-base font-body leading-relaxed text-text">
            {Array.isArray(modalData?.description) ? (
              modalData.description.map((paragraph, i) => (
                <p key={i} dangerouslySetInnerHTML={{ __html: paragraph }} />
              ))
            ) : (
              <p dangerouslySetInnerHTML={{ __html: modalData?.description }} />
            )}
          </div>

          <ul className="flex flex-wrap gap-2 mb-8 text-text font-body list-none p-0 m-0">
            {modalData?.disciplines.map((d, i) => (
              <li
                key={i}
                className="text-sm inline-flex items-center justify-center font-bold bg-primary text-[#000000] border border-[#111111] px-4 py-1.5 rounded-full leading-none"
              >
                {d}
              </li>
            ))}
          </ul>

          {modalData?.link && (
            <div className="mt-auto pt-6 border-t border-[#33333D] dark:border-[#D4D4DC] flex flex-wrap items-center gap-3 justify-center md:justify-start">
              {isYouTubeLink(modalData.link) ? (
                <FancyButton
                  label={t('Reproducir vídeo', 'Play video')}
                  icon={
                    <Icon
                      icon="material-symbols:play-circle-outline-rounded"
                      width="24"
                      height="24"
                      className="text-current"
                    />
                  }
                  onClick={() => {
                    const targetProject = modalData;
                    closeModal();
                    onPlayVideo?.(targetProject);
                  }}
                />
              ) : (
                <a
                  href={modalData.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-primary text-[#000000] border-2 border-[#111111] font-heading text-sm hover:bg-[#111111] hover:text-[#FFFFFF] dark:hover:bg-[#FFFFFF] dark:hover:text-[#000000] transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#111111] dark:focus-visible:outline-[#FFE600]"
                >
                  <span>{t('Visitar proyecto', 'Visit project')}</span>
                  <Icon icon="material-symbols:open-in-new-rounded" width="20" height="20" aria-hidden="true" />
                </a>
              )}
            </div>
          )}
        </div>
      </Modal>
    </div>
  );
});

export default ProjectSlider;
