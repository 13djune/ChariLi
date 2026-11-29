import '../index.css';
import Modal from 'react-modal';
import { useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import FancyButton from '../components/FancyButton';
import { Icon } from '@iconify/react';

Modal.setAppElement('#root');

export default function ProjectSlider({ project, index = 0, onImageClick }) {
  const [modalData, setModalData] = useState(null);
  const [isDraggingState, setIsDraggingState] = useState(false);
  const scrollRef = useRef(null);
  const hasDraggedRef = useRef(false);

  const openInfoModal = () => setModalData(project);
  const closeModal = () => setModalData(null);

  useEffect(() => {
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

    // Seamless infinite scroll helper in both directions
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
      if (!isPaused && !isDown && Math.abs(velocity) <= 0.15) {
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
        // Keep momentum velocity from last move
        inertiaId = requestAnimationFrame(runInertia);
        // Reset hasDraggedRef shortly after click event phase completes
        setTimeout(() => {
          hasDraggedRef.current = false;
        }, 80);
      }
    };

    // Touch events for mobile & tablet smooth drag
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

      // Only hijack horizontal gesture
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

    // Capture-phase click blocker: prevents opening lightbox when releasing a drag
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
  }, []);

  const isEven = index % 2 === 0;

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

  return (
    <div className="space-y-12 w-full">
      <div key={project.id} className="relative">
        <div className="flex justify-between items-center gap-4 mb-4">
          <motion.h2
            initial={{ opacity: 0, x: isEven ? -45 : 45, y: 12, rotate: isEven ? -2 : 2 }}
            whileInView={{ opacity: 1, x: 0, y: 0, rotate: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ type: 'spring', stiffness: 200, damping: 18 }}
            className="text-3xl font-heading text-text"
          >
            {project.title}
          </motion.h2>
          <motion.div
            initial={{ opacity: 0, scale: 0.75, x: 30 }}
            whileInView={{ opacity: 1, scale: 1, x: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ type: 'spring', stiffness: 240, damping: 18, delay: 0.08 }}
            className="flex items-center justify-center shrink-0"
          >
            <div className="hidden md:flex items-center justify-center">
              <FancyButton
                label="Más info"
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
              className="md:hidden inline-flex items-center justify-center w-11 h-11 rounded-full border-2 border-text bg-background text-text hover:bg-primary hover:text-black-500 active:scale-95 transition-all duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary cursor-pointer shrink-0" 
              aria-label="Más info"
            >
              <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 16 16"><path fill="currentColor" fillRule="evenodd" d="M8 16A8 8 0 1 0 8 0a8 8 0 0 0 0 16M9 5a1 1 0 1 1-2 0a1 1 0 0 1 2 0M7 7a.75.75 0 0 0 0 1.5h.25v2h-1a.75.75 0 0 0 0 1.5h3.5a.75.75 0 0 0 0-1.5h-1V7z" clipRule="evenodd"/></svg>
            </button>
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0, x: isEven ? 60 : -60, y: 24, scale: 0.95 }}
          whileInView={{ opacity: 1, x: 0, y: 0, scale: 1 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.55, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
          className={`marquee-scroll-wrapper overflow-y-hidden py-6 select-none ${
            isDraggingState ? 'cursor-grabbing' : 'cursor-grab'
          }`}
          ref={scrollRef}
        >
          <div className="marquee-scroll-content">
            {[...project.media, ...project.media].map((media, i) => (
              <div key={i} className="marquee-item">
                {media.type === 'image' ? (
                  <button
                    type="button"
                    onClick={(e) => handleImageButtonClick(e, media)}
                    onDragStart={(e) => e.preventDefault()}
                    className={`p-0 m-0 border-0 bg-transparent relative block group rounded-xl overflow-hidden shadow-lg hover:shadow-2xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 focus-visible:ring-offset-background transition-all duration-500 ease-out ${
                      isDraggingState ? 'cursor-grabbing scale-[0.98]' : 'cursor-grab active:scale-95'
                    }`}
                    aria-label={`Ver ${project.title} imagen ${i + 1} en pantalla completa`}
                  >
                    <div className="relative">
                      <img
                        decoding="async"
                        src={media.src}
                        alt={`${project.title} ${i + 1}`}
                        className={`w-[280px] sm:w-[320px] md:w-[450px] h-[320px] md:h-[400px] object-cover transition-transform duration-700 ease-out select-none pointer-events-none ${
                          isDraggingState ? '' : 'group-hover:scale-105'
                        }`}
                        draggable={false}
                      />
                      <div
                        className={`absolute inset-0 bg-gradient-to-t from-black/55 via-transparent to-transparent transition-opacity duration-300 pointer-events-none ${
                          isDraggingState ? 'opacity-0' : 'opacity-60 group-hover:opacity-100'
                        }`}
                      />
                      <span
                        aria-hidden="true"
                        className={`absolute bottom-3 right-3 inline-flex items-center justify-center w-10 h-10 rounded-full bg-[#040316] text-[#FFCC00] border-2 border-[#FFCC00] ring-2 ring-[#040316] shadow-[0_4px_16px_rgba(0,0,0,0.85)] transition-all duration-300 pointer-events-none ${
                          isDraggingState
                            ? 'opacity-70 scale-95'
                            : 'opacity-100 group-hover:bg-[#FFCC00] group-hover:text-[#040316] group-hover:border-[#040316] group-hover:ring-[#FFCC00] group-hover:scale-105 group-focus-visible:bg-[#FFCC00] group-focus-visible:text-[#040316] group-focus-visible:border-[#040316] group-focus-visible:ring-[#FFCC00] group-focus-visible:scale-105'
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
                ) : (
                  <div className="overflow-hidden rounded-xl bg-secondary">
                    <video
                      src={media.src}
                      muted
                      autoPlay
                      loop
                      className="w-[280px] sm:w-[320px] md:w-[450px] h-[320px] md:h-[400px] object-cover pointer-events-none"
                    />
                  </div>
                )}
              </div>
            ))}
          </div>
        </motion.div>
      </div>

      <Modal
        isOpen={!!modalData}
        onRequestClose={closeModal}
        shouldCloseOnOverlayClick={true}
        className="relative mx-auto mt-10 mb-10 max-w-5xl w-[95%] bg-background text-text outline-none rounded-2xl shadow-2xl z-[9999] flex flex-col-reverse md:flex-row overflow-hidden border border-neutral-700"
        overlayClassName="fixed inset-0 bg-black/90 backdrop-blur-sm flex justify-center items-start overflow-y-auto z-[9998]"
      >
        <button
          type="button"
          onClick={closeModal}
          className="nav-button nav-close"
          aria-label="Cerrar"
        >
          <svg xmlns="http://www.w3.org/2000/svg" width="26" height="26" viewBox="0 0 24 24"><path fill="currentColor" d="M19 6.41L17.59 5L12 10.59L6.41 5L5 6.41L10.59 12L5 17.59L6.41 19L12 13.41L17.59 19L19 17.59L13.41 12z"/></svg>
        </button>

        {/* Galería (izquierda) */}
        <div className="w-full md:w-1/2 p-6 overflow-y-auto h-auto md:max-h-[85vh] border-b md:border-b-0 md:border-r border-neutral-700 custom-scrollbar bg-black/10">
          <div className="flex flex-col gap-6">
            {modalData?.media?.filter(m => m.type === 'image').slice(0, 1).map((media, i) => (
              <div key={i} className="shadow-lg rounded-xl overflow-hidden">
                {media.type === 'image' ? (
                  <img
                    src={media.src}
                    alt={`${modalData.title} ${i + 1}`}
                    className="w-full h-auto object-cover"
                    draggable={false}
                    loading="lazy"
                    decoding="async"
                  />
                ) : (
                  <video
                    src={media.src}
                    muted
                    autoPlay
                    loop
                    className="w-full h-auto object-cover"
                  />
                )}
              </div>
            ))}
          </div>
        </div>

        {/* Info (derecha) */}
        <div className="w-full md:w-1/2 p-8 sm:p-12 overflow-y-auto h-auto md:max-h-[85vh] custom-scrollbar flex flex-col bg-background">
          <h2 className="text-3xl font-heading uppercase tracking-wider mb-2 pr-12">
            {modalData?.title}
          </h2>
          <span className="text-sm font-heading text-neutral-500 mb-6 block">({modalData?.year})</span>

          <div className="mb-6 space-y-4 text-base font-body leading-relaxed text-text">
            {Array.isArray(modalData?.description) ? (
              modalData.description.map((paragraph, i) => (
                <p key={i} dangerouslySetInnerHTML={{ __html: paragraph }} />
              ))
            ) : (
              <p dangerouslySetInnerHTML={{ __html: modalData?.description }} />
            )}
          </div>

          <ul className="flex flex-wrap gap-2 mb-8 text-text font-body">
            {modalData?.disciplines.map((d, i) => (
              <li key={i} className="text-sm inline-flex items-center justify-center font-bold bg-primary text-black-500 px-3.5 py-1.5 rounded-full leading-none">{d}</li>
            ))}
          </ul>

          {modalData?.link && (
            <div className="mt-auto pt-6 border-t border-neutral-700 flex justify-center md:justify-start">
              <FancyButton
                label="Ver vídeo"
                icon={
                  <Icon
                    icon="material-symbols:open-in-new-rounded"
                    width="24"
                    height="24"
                    className="text-current"
                  />
                }
                onClick={() => window.open(modalData.link, '_blank')}
              />
            </div>
          )}
        </div>
      </Modal>
    </div>
  );
}
