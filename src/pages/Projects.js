import React, { useState, useEffect, useCallback, useMemo, useRef } from 'react';
import { createPortal } from 'react-dom';
import ProjectSlider from '../components/ProjectSlider';
import ProjectCardSkeleton from '../components/ProjectCardSkeleton';
import { BarcodeTag, PaperclipSvg } from '../components/ArchivalAccents';
import { AnimatePresence, motion } from 'framer-motion';
import { Icon } from '@iconify/react';
import { PROJECT_CATEGORY_IDS, getProjectsData } from '../data/portfolio';
import CameraViewfinder from '../components/CameraViewfinder';
import { useLanguage } from '../context/LanguageContext';

// Helper para extraer embed URL de YouTube
export function getYouTubeEmbedUrl(url) {
  if (!url) return null;
  try {
    const parsed = new URL(url);
    let videoId = null;
    if (parsed.hostname.includes('youtube.com')) {
      videoId = parsed.searchParams.get('v');
    } else if (parsed.hostname.includes('youtu.be')) {
      videoId = parsed.pathname.slice(1);
    }
    if (!videoId) return null;
    return `https://www.youtube-nocookie.com/embed/${videoId}?autoplay=1&rel=0`;
  } catch {
    return null;
  }
}

// =================================================================
// 1. LightboxModal Componente (para mostrar y navegar entre imágenes)
// =================================================================
const LightboxModal = ({ mediaList, initialIndex, projectTitle, onClose, t }) => {
  const [currentIndex, setCurrentIndex] = useState(initialIndex);

  const images = useMemo(
    () => mediaList.filter((item) => item.type === 'image'),
    [mediaList]
  );
  const totalImages = images.length;

  const handlePrev = useCallback(
    (e) => {
      e?.stopPropagation?.();
      setCurrentIndex((prev) => (prev > 0 ? prev - 1 : totalImages - 1));
    },
    [totalImages]
  );

  const handleNext = useCallback(
    (e) => {
      e?.stopPropagation?.();
      setCurrentIndex((prev) => (prev < totalImages - 1 ? prev + 1 : 0));
    },
    [totalImages]
  );

  // Preload adjacent full-resolution images for instant next/prev navigation
  useEffect(() => {
    if (totalImages <= 1) return;
    const neighbors = [
      (currentIndex + 1) % totalImages,
      (currentIndex - 1 + totalImages) % totalImages,
    ];
    neighbors.forEach((idx) => {
      const preload = new Image();
      preload.decoding = 'async';
      preload.src = images[idx].src;
    });
  }, [currentIndex, images, totalImages]);

  useEffect(() => {
    if (totalImages === 0) return;

    const handleKeyDown = (e) => {
      if (e.key === 'ArrowLeft') handlePrev(e);
      if (e.key === 'ArrowRight') handleNext(e);
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [onClose, handlePrev, handleNext, totalImages]);

  const currentImage = images[currentIndex];
  if (!currentImage) return null;

  return createPortal(
    <div
      role="dialog"
      aria-modal="true"
      aria-label={t(`Galería de ${projectTitle || 'proyecto'}`, `${projectTitle || 'Project'} gallery`)}
      className="modal-backdrop-lightbox !bg-[#000000]/95 px-4"
      onClick={onClose}
    >
      {totalImages > 1 && (
        <button
          type="button"
          className="nav-button nav-left"
          onClick={handlePrev}
          aria-label={t('Anterior', 'Previous')}
        >
          <Icon icon="material-symbols:chevron-left-rounded" width="28" height="28" aria-hidden="true" />
        </button>
      )}

      <div className="modal-content-lightbox" onClick={(e) => e.stopPropagation()}>
        <img
          decoding="async"
          src={currentImage.src}
          srcSet={currentImage.fullSrcSet}
          sizes="90vw"
          alt={`${projectTitle || t('Proyecto', 'Project')} — ${t('Imagen', 'Image')} ${currentIndex + 1}`}
          className="max-w-full max-h-[80vh] object-contain rounded-xl border border-[#E5E5E5]/35"
        />
        <div className="info-bar rounded-b-xl flex items-center justify-between gap-4 px-5 py-2.5 bg-[#0A0A0E] border border-[#E5E5E5]/35 mt-2">
          <span className="font-heading text-sm text-[#FFFFFF] truncate">
            {projectTitle || t('Proyecto', 'Project')}
          </span>
          <span className="archival-mono text-xs text-[#FFE600] font-bold tabular-nums shrink-0">
            {String(currentIndex + 1).padStart(2, '0')} / {String(totalImages).padStart(2, '0')}
          </span>
        </div>
      </div>

      {totalImages > 1 && (
        <button
          type="button"
          className="nav-button nav-right"
          onClick={handleNext}
          aria-label={t('Siguiente', 'Next')}
        >
          <Icon icon="material-symbols:chevron-right-rounded" width="28" height="28" aria-hidden="true" />
        </button>
      )}

      <button
        type="button"
        className="nav-button nav-close"
        onClick={onClose}
        aria-label={t('Cerrar', 'Close')}
      >
        <Icon icon="material-symbols:close-rounded" width="24" height="24" aria-hidden="true" />
      </button>
    </div>,
    document.body
  );
};

// =================================================================
// 2. VideoModal Componente (reproducir pieza/teaser sin salir de la web)
// =================================================================
const VideoPlayerModal = ({ project, onClose, t }) => {
  const embedUrl = getYouTubeEmbedUrl(project?.link);

  useEffect(() => {
    if (!project) return;
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [project, onClose]);

  if (!project || !embedUrl) return null;

  return createPortal(
    <motion.div
      role="dialog"
      aria-modal="true"
      aria-label={t(`Reproductor de vídeo: ${project.title}`, `Video player: ${project.title}`)}
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.2 }}
      className="fixed inset-0 z-[10002] bg-[#000000]/94 backdrop-blur-md flex items-center justify-center p-4 sm:p-6"
      onClick={onClose}
    >
      <motion.div
        initial={{ opacity: 0, scale: 0.96, y: 12 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.96, y: 8 }}
        transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
        onClick={(e) => e.stopPropagation()}
        className="w-full max-w-5xl rounded-2xl overflow-hidden bg-[#0A0A0E] border border-[#E5E5E5]/35 shadow-2xl"
      >
        {/* Cabecera del reproductor */}
        <div className="flex items-center justify-between gap-4 px-5 py-3.5 border-b border-[#E5E5E5]/25 text-[#FFFFFF]">
          <div className="min-w-0">
            <h3 className="font-heading text-lg sm:text-xl tracking-wide truncate text-[#FFFFFF]">
              {project.title}
            </h3>
            <p className="archival-mono text-xs text-[#E5E5E5] truncate">
              {project.year} · {project.format} · {project.role}
            </p>
          </div>
          <div className="flex items-center gap-2 shrink-0">
            <a
              href={project.link}
              target="_blank"
              rel="noopener noreferrer"
              className="hidden sm:inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full border border-[#E5E5E5] text-xs font-bodyBold text-[#FFFFFF] hover:bg-[#FFE600] hover:text-[#000000] hover:border-[#FFE600] active:bg-[#FFFFFF] active:text-[#000000] transition-colors whitespace-nowrap focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FFE600]"
            >
              <span>{t('Abrir en YouTube', 'Open on YouTube')}</span>
              <Icon icon="material-symbols:open-in-new-rounded" width="15" height="15" aria-hidden="true" />
            </a>
            <button
              type="button"
              onClick={onClose}
              aria-label={t('Cerrar reproductor de vídeo', 'Close video player')}
              className="inline-flex items-center justify-center w-10 h-10 rounded-full border border-[#E5E5E5] text-[#FFFFFF] hover:bg-[#FFE600] hover:text-[#000000] hover:border-[#FFE600] active:bg-[#FFFFFF] active:text-[#000000] transition-colors cursor-pointer focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FFE600]"
            >
              <Icon icon="material-symbols:close-rounded" width="22" height="22" aria-hidden="true" />
            </button>
          </div>
        </div>

        {/* Iframe 16:9 responsivo */}
        <div className="relative w-full aspect-video bg-black">
          <iframe
            src={embedUrl}
            title={t(`Reproductor de ${project.title}`, `${project.title} player`)}
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
            allowFullScreen
            className="absolute inset-0 w-full h-full border-0"
          />
        </div>
      </motion.div>
    </motion.div>,
    document.body
  );
};

export default function Proyectos() {
  const { lang, t } = useLanguage();
  const [activeCategory, setActiveCategory] = useState('all');
  const [sortBy, setSortBy] = useState('newest');
  const [isCardsLoading, setIsCardsLoading] = useState(true);
  const isFirstMountRef = useRef(true);
  const [modalState, setModalState] = useState({
    isOpen: false,
    mediaList: [],
    initialIndex: 0,
    projectTitle: '',
  });
  const [videoModalProject, setVideoModalProject] = useState(null);

  const categoryLabelMap = useMemo(
    () => ({
      all: t('Todos', 'All'),
      photo: t('Fotografía', 'Photography'),
      film: t('Cine & Videoclip', 'Film & Music Video'),
      creative: t('Dirección Creativa', 'Creative Direction'),
      bts: 'Making Of / BTS',
      production: t('Producción & Cámara', 'Production & Camera'),
    }),
    [t]
  );

  const sortOptions = useMemo(
    () => [
      { id: 'newest', label: t('Más recientes', 'Newest') },
      { id: 'oldest', label: t('Más antiguos', 'Oldest') },
      { id: 'alpha', label: 'A–Z' },
    ],
    [t]
  );

  const projects = useMemo(() => getProjectsData(lang, t), [lang, t]);

  useEffect(() => {
    setIsCardsLoading(true);
    const delay = isFirstMountRef.current ? 180 : 120;
    isFirstMountRef.current = false;
    const timer = setTimeout(() => {
      setIsCardsLoading(false);
    }, delay);
    return () => clearTimeout(timer);
  }, [activeCategory, sortBy]);

  const openModal = useCallback((mediaList, initialIndex, projectTitle = '') => {
    setModalState({
      isOpen: true,
      mediaList,
      initialIndex,
      projectTitle,
    });
  }, []);

  const closeModal = useCallback(() => {
    setModalState({
      isOpen: false,
      mediaList: [],
      initialIndex: 0,
      projectTitle: '',
    });
  }, []);

  const openVideoModal = useCallback((project) => {
    setVideoModalProject(project);
  }, []);

  const closeVideoModal = useCallback(() => {
    setVideoModalProject(null);
  }, []);

  const handleTagToggle = useCallback((categoryId) => {
    setActiveCategory((prev) => (prev === categoryId ? 'all' : categoryId));
  }, []);

  const categoryCounts = useMemo(() => {
    const counts = { all: projects.length };
    PROJECT_CATEGORY_IDS.slice(1).forEach((cat) => {
      counts[cat] = projects.filter((p) => p.categories.includes(cat)).length;
    });
    return counts;
  }, [projects]);

  const filteredProjects = useMemo(() => {
    const base =
      activeCategory === 'all'
        ? [...projects]
        : projects.filter((p) => p.categories.includes(activeCategory));

    if (sortBy === 'newest') {
      base.sort((a, b) => b.year - a.year || a.id - b.id);
    } else if (sortBy === 'oldest') {
      base.sort((a, b) => a.year - b.year || a.id - b.id);
    } else if (sortBy === 'alpha') {
      base.sort((a, b) => a.title.localeCompare(b.title, lang));
    }

    return base;
  }, [activeCategory, sortBy, projects, lang]);

  return (
    <>
      <section className="pt-[76px] md:pt-16 w-full">
        <div className="w-full h-[50dvh] min-h-[340px] max-h-[560px] md:h-[520px] relative">
          <div className="flex flex-col items-center absolute top-1/2 left-1/2 w-full px-6 -translate-x-1/2 -translate-y-1/2 z-10 pointer-events-none">
            <motion.h1
              initial={{ opacity: 0, scale: 1.12, y: 16 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
              className="font-heading text-text text-5xl sm:text-6xl mb-4"
            >
              {t('Proyectos', 'Projects')}
            </motion.h1>
            <motion.p
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
              className="text-[#33333D] dark:text-[#E5E5E5] text-center text-[15px] sm:text-lg px-4 max-w-xl"
            >
              {lang === 'en' ? (
                <>
                  Here you can explore all the <strong>projects</strong> I have <strong>worked on</strong>.
                </>
              ) : (
                <>
                  Aquí podrás ver todos los <strong>proyectos</strong> en los que he <strong>participado</strong>.
                </>
              )}
            </motion.p>
          </div>
          <CameraViewfinder />
        </div>
      </section>

      {/* Filtering & Sorting Controls — Archival Catalog Box */}
      <section
        aria-label={t('Filtros y ordenación de proyectos', 'Project filters and sorting')}
        className="mx-auto px-6 md:px-12 pb-8 max-w-full"
      >
        <div className="archival-binder-sheet relative flex flex-col gap-5 p-5 sm:p-7">
          <PaperclipSvg className="w-6 h-12 text-[#111111] dark:text-[#FFE600] absolute -top-5 right-8 hidden sm:block z-30 rotate-6" />
          <div
            aria-hidden="true"
            className="flex flex-wrap items-center justify-between gap-2 pb-3 border-b border-dashed border-[#33333D] dark:border-[#D4D4DC] text-[#33333D] dark:text-[#E5E5E5]"
          >
            <span className="archival-mono text-[11px] font-semibold uppercase tracking-[0.2em]">
              {t('Catálogo audiovisual · Archivo de obra', 'Audiovisual Catalog · Work Archive')}
            </span>
            <BarcodeTag code="CAT-FILM-PHOTO" />
          </div>
          <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
            {/* Category Filter Buttons */}
            <div
              role="group"
              aria-label={t('Filtrar por categoría', 'Filter by category')}
              className="flex flex-wrap items-center gap-2.5"
            >
              {PROJECT_CATEGORY_IDS.map((categoryId) => {
                const isActive = activeCategory === categoryId;
                const count = categoryCounts[categoryId] ?? 0;
                return (
                  <button
                    key={categoryId}
                    type="button"
                    onClick={() => setActiveCategory(categoryId)}
                    aria-pressed={isActive}
                    className={`inline-flex items-center gap-2 px-4 py-2 min-h-[42px] rounded-full border text-sm font-heading tracking-wide whitespace-nowrap shrink-0 cursor-pointer transition-all duration-200 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#111111] dark:focus-visible:outline-[#FFE600] active:scale-95 ${
                      isActive
                        ? 'bg-[#111111] text-[#FFFFFF] border-[#111111] dark:bg-[#FFE600] dark:text-[#000000] dark:border-[#FFE600] shadow-[0_3px_0_var(--text-color)] -translate-y-0.5'
                        : 'bg-background text-[#111111] border-[#111111] hover:bg-[#111111] hover:text-[#FFFFFF] active:bg-[#111111] active:text-[#FFFFFF] dark:text-[#FFFFFF] dark:border-[#E5E5E5] dark:hover:bg-[#FFE600] dark:hover:text-[#000000] dark:hover:border-[#FFE600] dark:active:bg-[#FFFFFF] dark:active:text-[#000000]'
                    }`}
                  >
                    <span>{categoryLabelMap[categoryId]}</span>
                    <span className="text-xs font-bodyBold tabular-nums">
                      {count}
                    </span>
                  </button>
                );
              })}
            </div>

            {/* Sort Controls */}
            <div className="flex flex-wrap items-center gap-2 shrink-0">
              <span className="text-xs font-bodyBold text-[#33333D] dark:text-[#E5E5E5] mr-1 inline-flex items-center gap-1.5">
                <Icon
                  icon="material-symbols:sort-rounded"
                  width="18"
                  height="18"
                  aria-hidden="true"
                />
                {t('Ordenar:', 'Sort:')}
              </span>
              <div
                role="group"
                aria-label={t('Ordenar proyectos', 'Sort projects')}
                className="inline-flex items-center p-1 rounded-full border border-[#111111] dark:border-[#E5E5E5] bg-background gap-1"
              >
                {sortOptions.map((option) => {
                  const isSelected = sortBy === option.id;
                  return (
                    <button
                      key={option.id}
                      type="button"
                      onClick={() => setSortBy(option.id)}
                      aria-pressed={isSelected}
                      className={`px-3 py-1.5 min-h-[34px] rounded-full text-xs font-bodyBold whitespace-nowrap cursor-pointer transition-colors duration-200 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#111111] dark:focus-visible:outline-[#FFE600] ${
                        isSelected
                          ? 'bg-[#111111] text-[#FFFFFF] dark:bg-[#FFE600] dark:text-[#000000]'
                          : 'text-[#111111] hover:bg-[#111111] hover:text-[#FFFFFF] dark:text-[#FFFFFF] dark:hover:bg-[#FFE600] dark:hover:text-[#000000]'
                      }`}
                    >
                      {option.label}
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Active Results Bar */}
          <div className="flex flex-wrap items-center justify-between gap-2 text-xs sm:text-sm font-body text-[#33333D] dark:text-[#E5E5E5]">
            <p className="tabular-nums" aria-live="polite">
              {t('Mostrando', 'Showing')} <strong className="text-text">{filteredProjects.length}</strong>{' '}
              {t('de', 'of')} <strong className="text-text">{projects.length}</strong>{' '}
              {t('proyectos', 'projects')}
              {activeCategory !== 'all' && (
                <>
                  {' '}{t('en', 'in')} <strong className="text-text">{categoryLabelMap[activeCategory]}</strong>
                </>
              )}
            </p>
            {activeCategory !== 'all' && (
              <button
                type="button"
                onClick={() => setActiveCategory('all')}
                className="inline-flex items-center gap-1 px-3 py-1 rounded-full text-xs font-heading text-[#111111] dark:text-[#FFFFFF] border border-[#111111] dark:border-[#E5E5E5] hover:bg-[#111111] hover:text-[#FFFFFF] dark:hover:bg-[#FFE600] dark:hover:text-[#000000] dark:hover:border-[#FFE600] transition-colors cursor-pointer focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#111111] dark:focus-visible:outline-[#FFE600]"
              >
                <Icon icon="material-symbols:close-rounded" width="16" height="16" aria-hidden="true" />
                {t('Ver todos los proyectos', 'Show all projects')}
              </button>
            )}
          </div>
        </div>
      </section>

      <section className="mx-auto pb-12 px-6 md:px-12 overflow-x-hidden">
        <AnimatePresence mode="wait">
          {isCardsLoading ? (
            <motion.div
              key={`skeleton-${activeCategory}-${sortBy}`}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.16, ease: 'easeOut' }}
            >
              <ProjectCardSkeleton
                count={Math.min(filteredProjects.length || 3, 3)}
              />
            </motion.div>
          ) : (
            <motion.div
              key={`cards-${activeCategory}-${sortBy}`}
              initial={{ opacity: 1 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.16 }}
            >
              {filteredProjects.map((project, index) => (
                <motion.section
                  layout="position"
                  key={`${activeCategory}-${sortBy}-${project.id}`}
                  id={project.title.toLowerCase()}
                  initial={{ opacity: 0, y: 16, scale: 0.985 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: -10, scale: 0.985 }}
                  transition={{
                    duration: 0.28,
                    delay: Math.min(index * 0.045, 0.22),
                    ease: [0.22, 1, 0.36, 1],
                  }}
                  className="py-10 border-t-2 border-dashed px-0 border-primary max-w-full relative"
                >
                  <ProjectSlider
                    project={project}
                    index={index}
                    onImageClick={(mediaList, imgIdx) =>
                      openModal(mediaList, imgIdx, project.title)
                    }
                    onPlayVideo={() => openVideoModal(project)}
                    activeCategory={activeCategory}
                    categoryLabelMap={categoryLabelMap}
                    onCategoryClick={handleTagToggle}
                  />
                </motion.section>
              ))}
            </motion.div>
          )}
        </AnimatePresence>
      </section>

      {modalState.isOpen && (
        <LightboxModal
          mediaList={modalState.mediaList}
          initialIndex={modalState.initialIndex}
          projectTitle={modalState.projectTitle}
          onClose={closeModal}
          t={t}
        />
      )}

      <AnimatePresence>
        {videoModalProject && (
          <VideoPlayerModal
            project={videoModalProject}
            onClose={closeVideoModal}
            t={t}
          />
        )}
      </AnimatePresence>
    </>
  );
}