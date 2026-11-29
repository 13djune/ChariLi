import React, { useState, useEffect } from 'react';
import { createPortal } from 'react-dom';
import { motion, AnimatePresence, useMotionValue, useSpring } from 'framer-motion';
import '../index.css';
import { ASSETS } from '../constants/assets';
import RevealOnScroll from './RevealOnScroll';

const images = ASSETS.GALLERY.map((src, i) => ({
  src,
  title: `Imagen ${i + 1}`,
  description: "..."
}));

const SPRING_CONFIG = { stiffness: 220, damping: 16, mass: 0.6 };

const GalleryItem = ({ img, idx, setSelectedIndex }) => {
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

    const moveX = Math.max(-25, Math.min(25, (e.nativeEvent.movementX || 0) * 1.2));
    const moveY = Math.max(-25, Math.min(25, (e.nativeEvent.movementY || 0) * 1.2));

    x.set(relX * 26 + moveX);
    y.set(relY * 26 + moveY);
    rotate.set(relX * 14 + moveX * 0.25);
    scale.set(1.14);
  };

  const handleMouseEnter = () => {
    if (window.innerWidth < 768) return;
    scale.set(1.14);
  };

  const handleMouseLeave = () => {
    x.set(0);
    y.set(0);
    rotate.set(0);
    scale.set(1);
  };

  return (
    <RevealOnScroll
      className="media cursor-pointer relative hover:z-20 w-full aspect-square snap-center"
      onClick={() => setSelectedIndex(idx)}
      delay={(idx % 10) * 35}
      distance={26}
      duration={550}
      threshold={0.05}
    >
      <motion.div
        className="w-full h-full"
        onMouseMove={handleMouseMove}
        onMouseEnter={handleMouseEnter}
        onMouseLeave={handleMouseLeave}
        style={{
          x: springX,
          y: springY,
          rotate: springRotate,
          scale: springScale,
          willChange: 'transform'
        }}
      >
        <img 
          src={img.src} 
          alt={img.title} 
          loading={idx < 12 ? 'eager' : 'lazy'}
          decoding="async"
          className="w-full h-full object-cover rounded-xl shadow-md pointer-events-none select-none"
        />
      </motion.div>
    </RevealOnScroll>
  );
};

export default function Gallery() {
  const [selectedIndex, setSelectedIndex] = useState(null);

  // Preload full-resolution image and neighbors when lightbox opens
  useEffect(() => {
    if (selectedIndex === null) return;
    const indicesToPreload = [
      selectedIndex,
      (selectedIndex + 1) % images.length,
      (selectedIndex - 1 + images.length) % images.length,
    ];
    indicesToPreload.forEach((i) => {
      const preloadImg = new Image();
      preloadImg.src = images[i].src;
    });
  }, [selectedIndex]);

  const handlePrev = () => {
    setSelectedIndex((prev) => (prev > 0 ? prev - 1 : images.length - 1));
  };

  const handleNext = () => {
    setSelectedIndex((prev) => (prev < images.length - 1 ? prev + 1 : 0));
  };

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (selectedIndex === null) return;
      if (e.key === 'ArrowLeft') handlePrev();
      if (e.key === 'ArrowRight') handleNext();
      if (e.key === 'Escape') setSelectedIndex(null);
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [selectedIndex]);

  return (
    <RevealOnScroll
      as="section"
      distance={36}
      duration={650}
      threshold={0.08}
      className="mwg_effect000 max-w-5xl mx-auto my-12 md:my-[9rem] px-6 md:px-12"
    >
      <div className="header flex flex-col items-center text-center mb-4">
        <RevealOnScroll as="h1" delay={40} distance={22} className="text-3xl font-bold mb-3 text-text">
          Mi álbum
        </RevealOnScroll>
        <RevealOnScroll
          as="p"
          delay={120}
          distance={22}
          className="text-text/80 font-body text-sm sm:text-base max-w-xl leading-relaxed px-2"
        >
          Un rincón personal de disparos sueltos y retales cotidianos. Fotos sin guion ni orden fijo, guardadas simplemente por la luz, el color o las ganas de mirar dos veces.
        </RevealOnScroll>
      </div>

      <div className="grid grid-rows-4 grid-flow-col auto-cols-[28%] sm:auto-cols-[22%] md:grid-rows-none md:grid-flow-row md:grid-cols-6 lg:grid-cols-8 xl:grid-cols-10 gap-2 md:gap-4 p-4 md:p-8 overflow-x-auto md:overflow-visible snap-x snap-mandatory md:snap-none hide-scrollbar max-w-[1200px] mx-auto w-full">
        {images.map((img, idx) => (
          <GalleryItem key={idx} img={img} idx={idx} setSelectedIndex={setSelectedIndex} />
        ))}
      </div>

      {selectedIndex !== null && createPortal(
        <AnimatePresence>
          <motion.div 
            className="modal-backdrop-lightbox !bg-black-500/90" 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedIndex(null)}
          >
            <button 
              type="button"
              className="nav-button nav-left" 
              onClick={(e) => { e.stopPropagation(); handlePrev(); }}
              aria-label="Anterior"
            >
              <svg xmlns="http://www.w3.org/2000/svg" width="26" height="26" viewBox="0 0 24 24"><path fill="currentColor" d="M15.41 7.41L14 6l-6 6l6 6l1.41-1.41L10.83 12z"/></svg>
            </button>

            <motion.div 
              className="modal-content-lightbox" 
              onClick={(e) => e.stopPropagation()}
              layoutId={`gallery-img-${selectedIndex}`}
            >
              <motion.img loading="lazy" decoding="async" 
                src={images[selectedIndex].src} 
                alt={images[selectedIndex].title} 
                className="max-w-full max-h-[85vh] object-contain rounded-xl"
              />
              <motion.div 
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="absolute bottom-0 left-0 right-0 p-6 bg-gradient-to-t from-black/80 to-transparent text-white font-body"
              >
                <h2 className="text-xl font-bold">{images[selectedIndex].title}</h2>
                <p>{images[selectedIndex].description}</p>
              </motion.div>
            </motion.div>

            <button 
              type="button"
              className="nav-button nav-right" 
              onClick={(e) => { e.stopPropagation(); handleNext(); }}
              aria-label="Siguiente"
            >
              <svg xmlns="http://www.w3.org/2000/svg" width="26" height="26" viewBox="0 0 24 24"><path fill="currentColor" d="M10 6L8.59 7.41L13.17 12l-4.58 4.59L10 18l6-6z"/></svg>
            </button>
            <button 
              type="button"
              className="nav-button nav-close" 
              onClick={() => setSelectedIndex(null)}
              aria-label="Cerrar"
            >
              <svg xmlns="http://www.w3.org/2000/svg" width="26" height="26" viewBox="0 0 24 24"><path fill="currentColor" d="M19 6.41L17.59 5L12 10.59L6.41 5L5 6.41L10.59 12L5 17.59L6.41 19L12 13.41L17.59 19L19 17.59L13.41 12z"/></svg>
            </button>

          </motion.div>
        </AnimatePresence>,
        document.body
      )}
    </RevealOnScroll>
  );
}

