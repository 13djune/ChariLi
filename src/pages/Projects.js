import React, { useState, useEffect, useCallback } from 'react';
import { createPortal } from 'react-dom';
import ProjectSlider from '../components/ProjectSlider';
import { motion } from 'framer-motion';
import RevealOnScroll from '../components/RevealOnScroll';

import { ASSETS } from '../constants/assets';

import CameraViewfinder from '../components/CameraViewfinder';



// =================================================================
// 1. LightboxModal Componente (para mostrar y navegar entre imágenes)
// =================================================================
const LightboxModal = ({ mediaList, initialIndex, onClose }) => {
  // HOOKS se llaman siempre al inicio
  const [currentIndex, setCurrentIndex] = useState(initialIndex);

  // Filtrar solo imágenes para la galería
  const images = mediaList.filter(item => item.type === 'image');
  const totalImages = images.length;

  const handlePrev = useCallback((e) => {
    e.stopPropagation();
    setCurrentIndex((prev) => (prev > 0 ? prev - 1 : totalImages - 1));
  }, [totalImages]);

  const handleNext = useCallback((e) => {
    e.stopPropagation();
    setCurrentIndex((prev) => (prev < totalImages - 1 ? prev + 1 : 0));
  }, [totalImages]);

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
    <div className="modal-backdrop-lightbox" onClick={onClose}>
      <button
        type="button"
        className="nav-button nav-left"
        onClick={handlePrev}
        aria-label="Anterior"
      >
        <svg xmlns="http://www.w3.org/2000/svg" width="26" height="26" viewBox="0 0 24 24"><path fill="currentColor" d="M15.41 7.41L14 6l-6 6l6 6l1.41-1.41L10.83 12z"/></svg>
      </button>

      <div className="modal-content-lightbox" onClick={(e) => e.stopPropagation()}>
        <img loading="lazy" decoding="async"
          src={currentImage.src}
          alt={`Imagen ${currentIndex + 1}`}
          className="max-w-full max-h-[85vh] object-contain rounded-xl"
        />
        <div className='info-bar'>
            <p>{currentImage.title || `Imagen ${currentIndex + 1}`}</p>
        </div>
      </div>

      <button
        type="button"
        className="nav-button nav-right"
        onClick={handleNext}
        aria-label="Siguiente"
      >
        <svg xmlns="http://www.w3.org/2000/svg" width="26" height="26" viewBox="0 0 24 24"><path fill="currentColor" d="M10 6L8.59 7.41L13.17 12l-4.58 4.59L10 18l6-6z"/></svg>
      </button>

      <button
        type="button"
        className="nav-button nav-close"
        onClick={onClose}
        aria-label="Cerrar"
      >
        <svg xmlns="http://www.w3.org/2000/svg" width="26" height="26" viewBox="0 0 24 24"><path fill="currentColor" d="M19 6.41L17.59 5L12 10.59L6.41 5L5 6.41L10.59 12L5 17.59L6.41 19L12 13.41L17.59 19L19 17.59L13.41 12z"/></svg>
      </button>
    </div>,
    document.body
  );
};
// =================================================================
// 2. Componente Proyectos con Estado del Modal
// =================================================================

const projects = [
  {
    id: 1,
    title: 'Gazpachuelo',
    year: 2023,
    description: [
      'Una joven malagueña intenta cocinar su primer gazpachuelo en su piso de estudiantes, pero su poca experiencia y su terquedad hacen que ni siquiera consiga montar la mayonesa.',
      'Premio a <strong>Mejor Corto en Festival ADN 2023</strong> y proyectado en el <strong>Festival Internacional de Cine en Guadalajara</strong> (FICG, MEXICO).'
    ],
    media: ASSETS.PROJECTS['Gazpachuelo'].map(src => ({ type: 'image', src })),
    disciplines: ['Directora', 'Dirección Creativa', 'Producción audiovisual'],
    link: 'https://www.youtube.com/watch?v=KA-7mkDLY28',
  },
  {
    id: 2,
    title: 'DURA',
    year: 2023,
    description: 'Grabando en un coche para Rakky Ripper en el videoclip "DURA"',
    media: ASSETS.PROJECTS['DURA'].map(src => ({ type: 'image', src })),
    disciplines: ['Operación de cámara', 'Dirección Creativa'],
    link: 'https://www.youtube.com/watch?v=ifsAMA9N4Mg',
  },
  {
    id: 3,
    title: 'Locurote',
    year: 2023,
    description: 'Videoclip de <strong>Daniel Arias</strong>.',
    media: ASSETS.PROJECTS['Locurote'].map(src => ({ type: 'image', src })),
    disciplines: ['Operación de cámara', 'Grabación de sonido', 'Fotografía fija'],
    link: 'https://www.youtube.com/watch?v=LLGJI6fENJA',
  },
  {
    id: 4,
    title: 'Química-Averzzo + DeKé Magazine',
    year: 2023,
    description: ['Foto fija promocional para videoclip "Química" de <strong>Averzzo</strong> en formato <strong>35mm</strong> con una película caducada.',
    'Portada de la revista "<strong>DeKé Magazine</strong>".'],
    media: ASSETS.PROJECTS['Química-Averzzo + DeKé Magazine'].map(src => ({ type: 'image', src })),
    disciplines: ['Fotografía fija', 'Dirección Creativa'],
    link: 'https://www.youtube.com/watch?v=Wr7C414tpU8',
  },
  {
    id: 5,
    title: 'Nave Oliva',
    year: 2025,
    description: 'Nave Oliva es un taller y espacio creativo en <strong>Lucero, Madrid</strong>. Se presenta como un "playground" para artistas, enfocado en el diseño, la dirección de arte y la fabricación, sirviendo como un punto de encuentro y trabajo para la comunidad artística. Nave Oliva es un taller y espacio creativo en Lucero, Madrid. Se presenta como un "playground" para artistas, enfocado en el diseño, la dirección de arte y la fabricación, sirviendo como un punto de encuentro y trabajo para la comunidad artística.',
    media: ASSETS.PROJECTS['Nave Oliva'].map(src => ({ type: 'image', src })),
    disciplines: ['Fotografía', 'Fotografía fija', 'BTS'],
    link: 'https://www.instagram.com/naveoliva/?hl=en',
  },
  // {
  //   id: 6,
  //   title: 'BenidormFest',
  //   year: 2022,
  //   description: '',
  //   media: [
  //     { type: 'image', src: ASSETS.Gazpachuelo_0 },
  //   ],
  //   disciplines: ['Fotografía', 'Fotografía fija', 'BTS', 'Postproducción'],
  //   link: 'https://www.youtube.com/watch?v=Wr7C414tpU8',
  // },
  {
    id: 7,
    title: 'LA CORRIENTE (Making Of)',
    year: 2022,
    description: 'Grabación y edición para el BTS del videoclip de Marta Sango y Rakky Ripper en Mini DV. Fotos BTS',
    media: ASSETS.PROJECTS['LA CORRIENTE (Making Of)'].map(src => ({ type: 'image', src })),
    disciplines: ['Edición de vídeo', 'Grabación de vídeo', 'BTS', 'Postproducción', 'Fotografía fija'],
    link: 'https://www.youtube.com/watch?v=rbM2dwoCa6k',
  },
  // {
  //   id: 8,
  //   title: 'Escapar (Making Of)',
  //   year: 2022,
  //   description: 'Grabación del BTS de "Escapar" de Marta Sango',
  //   media: [
  //     { type: 'image', src: ASSETS.Gazpachuelo_0 },
  //   ],
  //   disciplines: ['Edición de vídeo', 'Grabación de vídeo', 'BTS'],
  //   link: 'https://www.youtube.com/watch?v=VBfAksHBNY0',
  // },
  {
    id: 9,
    title: 'Funked Up',
    year: 2022,
    description: 'Videoclip para <strong>Sandra Iris</strong>. Fotografía fija del set en <strong>35mm</strong> en tres localizaciones/sets.',
    media: ASSETS.PROJECTS['Funked Up'].map(src => ({ type: 'image', src })),
    disciplines: ['Dirección artística', 'Fotografía fija', 'BTS'],
    link: 'https://www.youtube.com/watch?v=jTVdulBDvhE',
  },
  {
    id: 10,
    title: 'Randall Boggs',
    year: 2022,
    description: 'Fotografía fija / promocional para el videoclip "Randall Boggs" de <strong>Daniel Arias</strong>',
    media: ASSETS.PROJECTS['Randall Boggs'].map(src => ({ type: 'image', src })),
    disciplines: ['Fotografía', 'Fotografía fija'],
    link: 'https://www.youtube.com/watch?v=vw2QzYA7Huk',
  },
  // {
  //   id: 11,
  //   title: '2 + 2',
  //   year: 2021,
  //   description: 'Videoclip de 2+2 con Andrea Duro y Daniel Arias. Sonido, Dirección Creativa y foto fija (portada del single).',
  //   media: [
  //     { type: 'image', src: ASSETS.Gazpachuelo_0 },
  //   ],
  //   disciplines: ['Dirección artística', 'Dirección creativa', 'Fotografía fija', 'Grabación de sonido'],
  //   link: 'https://www.youtube.com/watch?v=SR9kwKygzw8',
  // },
];
export default function Proyectos() {

  // Estado para controlar el modal de la galería
  const [modalState, setModalState] = useState({
    isOpen: false,
    mediaList: [],
    initialIndex: 0,
  });

  const openModal = (mediaList, initialIndex) => {
    setModalState({
      isOpen: true,
      mediaList,
      initialIndex,
    });
  };

  const closeModal = () => {
    setModalState({
      isOpen: false,
      mediaList: [],
      initialIndex: 0,
    });
  };

  return (
    <>
        <div className="w-full h-[60dvh] md:h-[800px] relative">
          <div className="flex flex-col items-center absolute top-[50%] left-[50%] w-full px-6 -translate-x-1/2 -translate-y-1/2 z-10 pointer-events-none">
            <motion.h1
              initial={{ opacity: 0, scale: 1.25, y: 20, filter: 'blur(8px)' }}
              animate={{ opacity: 1, scale: 1, y: 0, filter: 'blur(0px)' }}
              transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
              className="font-heading text-text text-5xl mb-6"
            >
              Proyectos
            </motion.h1>
            <motion.p
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.14, ease: [0.16, 1, 0.3, 1] }}
              className="text-text text-center px-4"
            >
              Aquí podrás ver todos los proyectos en los que he participado.
            </motion.p>
          </div>
          <CameraViewfinder />
        </div>    
        <section className="mx-auto pb-12 px-6 md:px-12 overflow-x-hidden">
            {projects.map((project, index) => (
                <RevealOnScroll
                    as="section"
                    distance={36}
                    duration={650}
                    threshold={0.12}
                    id={project.title.toLowerCase()}
                    key={project.id}
                    className="py-12 border-t-2 px-0 border-primary max-w-full"
                >
                    <ProjectSlider project={project} index={index} onImageClick={openModal} />
                </RevealOnScroll>
            ))}
        </section>
        
        {/* Renderizado condicional del Modal */}
       {modalState.isOpen && (
          <LightboxModal
            mediaList={modalState.mediaList}
            initialIndex={modalState.initialIndex}
            onClose={closeModal}
          />
      )}
    </>
  );
}