import { Icon } from '@iconify/react';
import FancyButton from '../components/FancyButton';
import MrPotato from '../components/MrPotato';
import { ASSETS } from '../constants/assets';
import { motion } from 'framer-motion';
import React, { useRef, useState } from 'react';
import WorkLink from '../components/WorkLink';
import SkillCircle from '../components/SkillCircle';
import RevealOnScroll from '../components/RevealOnScroll';

export default function About() {
  const containerRef = useRef(null);
  const lomographyRef = useRef(null);
  const [isLomographyHovered, setIsLomographyHovered] = useState(false);

  const handleMouseEnter = () => {
    setIsLomographyHovered(true);
  };

  const handleMouseLeave = () => {
    setIsLomographyHovered(false);
  };
  
  const handleTouchStart = () => handleMouseEnter();
  const handleTouchEnd = () => handleMouseLeave();

  return (
    <>
      {/* Sección Bio + Collage Interactivo */}
      <RevealOnScroll
        as="section"
        distance={36}
        duration={650}
        threshold={0.15}
        className="max-w-4xl mx-auto px-6 md:px-0"
      >
        <div className="flex flex-col md:flex-row items-center justify-between mt-8 md:mt-16 w-full">
          <RevealOnScroll
            direction="left"
            distance={36}
            duration={650}
            delay={60}
            className="w-full md:w-1/2 mx-auto"
          >
            <div ref={containerRef} className="relative w-full">
              <img loading="lazy" decoding="async" src={ASSETS.xari} alt="Fondo" className="h-full w-full block" />

              <MrPotato
                className="z-10"
                image={ASSETS.Sevenup}
                container={containerRef}
              />
              <MrPotato
                className="z-10"
                image={ASSETS.Queso}
                container={containerRef}
              />
            </div>
          </RevealOnScroll>

          <div className="mt-12 md:mt-0 md:pl-8 font-body leading-relaxed w-full text-center md:text-left">
            <RevealOnScroll as="h1" delay={100} distance={24} className="text-3xl font-heading font-bold mb-4 text-text">
              ¡Hola! Soy Chari Li,
            </RevealOnScroll>
            <RevealOnScroll as="p" delay={170} distance={24} className="text-text">
              nací en <strong>Málaga</strong> y crecí en <strong>Torre del Mar</strong>, un pueblo en la costa de la Axarquía.
            </RevealOnScroll>
            <br />
            <RevealOnScroll as="p" delay={240} distance={24} className="text-text">
              Durante los años en los que estudié <strong>Comunicación Audiovisual</strong> en <strong>Madrid</strong>, no he parado
              de desarrollarme profesionalmente en diferentes campos.
            </RevealOnScroll>
            <br />
            <RevealOnScroll as="p" delay={310} distance={24} className="text-text">
              <strong>Nativa en redes sociales</strong>, desde muy joven he estado en contacto con el mundo del
              internet, llegando a gestionar junto a mi equipo cuentas y comunidades de <strong>más de
              70.000 seguidores</strong>.
            </RevealOnScroll>
            <br />
            <RevealOnScroll as="p" delay={380} distance={24} className="text-text">
              Estoy dispuesta a trabajar y desempeñar distintos cargos para ganar experiencia en los
              mundos que me apasionan. Nunca se termina de aprender sobre <strong>cine, televisión, radio,
              espectáculos…</strong>
            </RevealOnScroll>
          </div>
        </div>
      </RevealOnScroll>

      {/* Sección de trabajos - 3 Cards centradas con RevealOnScroll y accesibilidad ARIA */}
      <RevealOnScroll
        as="section"
        distance={36}
        duration={650}
        threshold={0.1}
        aria-label="Trayectoria, disciplinas y reconocimientos"
        className="max-w-6xl mx-auto px-6 my-12 md:my-[9rem]"
      >
        <div className="flex flex-wrap justify-center items-stretch gap-6 md:gap-8 w-full" role="list" aria-label="Tarjetas de trayectoria profesional">
          {/* CARD 1: Premios y festivales */}
          <RevealOnScroll
            as="article"
            delay={60}
            distance={36}
            duration={650}
            className="card group text-text dark:text-text hover:text-text focus-within:text-text dark:hover:text-text-inverse dark:focus-within:text-text-inverse"
            aria-labelledby="card-title-premios"
            aria-describedby="card-desc-premios"
            role="listitem"
            tabIndex={0}
          >
            <h2 id="card-title-premios" className="sr-only">
              Premios y selecciones en festivales de cine
            </h2>
            <p id="card-desc-premios" className="sr-only">
              Tarjeta interactiva con enlaces a los cortometrajes premiados Gazpachuelo y OutS1d3.
            </p>
            <div
              className="w-16 h-16 rounded-full bg-primary text-black-500 flex items-center justify-center shrink-0 shadow-sm"
              aria-hidden="true"
            >
              <Icon
                icon="material-symbols:trophy-outline-rounded"
                width="34"
                height="34"
              />
            </div>

            <div className="relative z-50 flex flex-col items-center justify-center flex-1 w-full mt-2 gap-3">
              <WorkLink
                className="font-heading text-text dark:group-hover:text-text-inverse dark:group-focus-within:text-text-inverse transition-colors duration-300"
                href="https://www.youtube.com/watch?v=KA-7mkDLY28"
                aria-label="Ver cortometraje Gazpachuelo en YouTube (se abre en una nueva pestaña)"
              >
                'Gazpachuelo'
              </WorkLink>
              <p className="text-sm text-center break-words transition-colors duration-300 dark:group-hover:text-text-inverse dark:group-focus-within:text-text-inverse">
                Categoría Mejor Corto en el <strong>Festival ADN 2023</strong>. Presentado y participando en el Festival Internacional de Cine en Guadalajara (México).
              </p>
              <WorkLink
                className="font-heading text-text dark:group-hover:text-text-inverse dark:group-focus-within:text-text-inverse transition-colors duration-300 mt-3"
                href="https://www.instagram.com/festivaladn/p/DITnXBNI4z6/?hl=en"
                aria-label="Ver publicación sobre el premio a OutS1d3 en Instagram (se abre en una nueva pestaña)"
              >
                "OutS1d3"
              </WorkLink>
              <p className="text-sm text-center break-words transition-colors duration-300 dark:group-hover:text-text-inverse dark:group-focus-within:text-text-inverse">
                Coordinación en departamentos de dirección y producción, ganador a mejor dirección de arte en el <strong>Festival ADN 2025</strong>.
              </p>
            </div>
          </RevealOnScroll>

          {/* CARD 2: Pills de las cosas que hago */}
          <RevealOnScroll
            as="article"
            delay={180}
            distance={36}
            duration={650}
            className="card group text-text dark:text-text hover:text-text focus-within:text-text dark:hover:text-text-inverse dark:focus-within:text-text-inverse"
            aria-labelledby="card-title-disciplinas"
            aria-describedby="card-desc-disciplinas"
            role="listitem"
            tabIndex={0}
          >
            <h2 id="card-title-disciplinas" className="sr-only">
              Disciplinas y especialidades audiovisuales
            </h2>
            <p id="card-desc-disciplinas" className="sr-only">
              Listado de roles y funciones audiovisuales que desempeño en rodajes, fotografía y creación digital.
            </p>
            <div
              className="w-16 h-16 rounded-full bg-primary text-black-500 flex items-center justify-center shrink-0 shadow-sm"
              aria-hidden="true"
            >
              <Icon
                icon="material-symbols:explosion-outline-rounded"
                width="34"
                height="34"
              />
            </div>

            <ul
              role="list"
              aria-label="Especialidades que realizo"
              className="relative z-50 flex flex-wrap justify-center items-center content-center gap-2.5 flex-1 w-full mt-2 list-none p-0 m-0"
            >
              {[
                'Dirección',
                'Producción',
                'Fotografía 35mm & Digital',
                'Foto fija',
                'Operación de cámara',
                'Sonido directo',
                'BTS / Making Of',
                'Dirección de arte',
                'Dirección creativa',
                'Edición de vídeo',
                'Postproducción',
                'Creación de contenido',
                'Social Media',
                'Guion',
              ].map((skill) => (
                <li
                  key={skill}
                  role="listitem"
                  className="pill transition-all duration-300 hover:scale-105 hover:-rotate-1 dark:group-hover:text-text-inverse dark:group-focus-within:text-text-inverse"
                >
                  {skill}
                </li>
              ))}
            </ul>
          </RevealOnScroll>

          {/* CARD 3: Prensa y Lomography */}
          <RevealOnScroll
            as="article"
            delay={300}
            distance={36}
            duration={650}
            className="card group text-text dark:text-text hover:text-text focus-within:text-text dark:hover:text-text-inverse dark:focus-within:text-text-inverse relative"
            aria-labelledby="card-title-prensa"
            aria-describedby="card-desc-prensa"
            role="listitem"
            tabIndex={0}
            onKeyDown={(e) => {
              if (e.key === 'Escape' && isLomographyHovered) {
                setIsLomographyHovered(false);
              }
            }}
          >
            <h2 id="card-title-prensa" className="sr-only">
              Apariciones en prensa y reconocimientos en Lomography
            </h2>
            <p id="card-desc-prensa" className="sr-only">
              Tarjeta interactiva con entrevista en Cadena SER y galería destacada en Lomography. Al enfocar o pasar el cursor sobre la sección de Lomography se despliegan tres portadas fotográficas premiadas.
            </p>
            <div
              ref={lomographyRef}
              className="w-16 h-16 rounded-full bg-primary text-black-500 flex items-center justify-center shrink-0 shadow-sm"
              aria-hidden="true"
            >
              <Icon
                icon="material-symbols:menu-book-outline-rounded"
                width="34"
                height="34"
              />
            </div>

            <div className="relative z-50 flex flex-col items-center justify-center flex-1 w-full mt-2 gap-4">
              <div className="flex flex-col items-center justify-center w-full">
                <WorkLink
                  className="font-heading text-text dark:group-hover:text-text-inverse dark:group-focus-within:text-text-inverse transition-colors duration-300"
                  href="https://cadenaser.com/nacional/2023/06/21/dos-cortometrajes-universitarios-espanoles-en-el-programa-oficial-del-festival-internacional-de-cine-de-guadalajara-cadena-ser/"
                  aria-label="Leer artículo en Cadena SER sobre la selección en el Festival Internacional de Cine de Guadalajara (se abre en una nueva pestaña)"
                >
                  Cadena Ser
                </WorkLink>

                <p className="text-sm text-center font-bodyItalic transition-colors duration-300 dark:group-hover:text-text-inverse dark:group-focus-within:text-text-inverse mt-1">
                  "Presentar en México un proyecto que refleja mi tierra, Andalucía, y exportar
                  Gazpachuelo a un festival de prestigio como el FICG, es todo un sueño para mí y mi
                  equipo." -Chari Li
                </p>
              </div>

              <div
                onMouseEnter={handleMouseEnter}
                onMouseLeave={handleMouseLeave}
                onTouchStart={handleTouchStart} 
                onTouchEnd={handleTouchEnd}
                onFocus={handleMouseEnter}
                onBlur={handleMouseLeave}
                aria-expanded={isLomographyHovered}
                aria-controls="lomography-floating-previews"
                aria-describedby="lomography-hover-hint"
                className="relative z-10 flex flex-col items-center justify-center w-full py-2"
              >
                <WorkLink 
                  className="font-heading block text-center mb-1 relative transition-colors duration-300 dark:group-hover:text-text-inverse dark:group-focus-within:text-text-inverse"
                  href="https://www.lomography.com/homes/charili/photos?order=trending"
                  aria-label="Ver perfil de fotografía analógica en Lomography (al enfocar muestra vista previa de portadas premiadas)"
                >
                  Lomography
                </WorkLink>

                <p
                  id="lomography-hover-hint"
                  className="text-sm text-center break-words transition-colors duration-300 dark:group-hover:text-text-inverse dark:group-focus-within:text-text-inverse relative"
                >
                  Seleccionada foto del día y foto del mes en Lomography.
                </p>
                <span className="sr-only" aria-live="polite">
                  {isLomographyHovered
                    ? 'Mostrando vista previa de tres portadas seleccionadas como foto del día y foto del mes en Lomography.'
                    : ''}
                </span>
              </div>
            </div>

            <div
              id="lomography-floating-previews"
              role="group"
              aria-label="Vista previa de portadas destacadas en Lomography"
              aria-hidden={!isLomographyHovered}
              className="absolute inset-0 flex justify-center items-center pointer-events-none z-50"
            >
              <motion.img loading="lazy" decoding="async"
                 className="pointer-events-none absolute shadow-2xl w-24 sm:w-32 md:w-40 lg:w-48 rounded-xl"
                 alt="Portada de Lomography seleccionada como Foto de la semana"
                 src={ASSETS.Lomo1}
                 initial={false}
                 animate={{ 
                   opacity: isLomographyHovered ? 1 : 0,
                   x: isLomographyHovered ? "-105%" : 0,
                   y: isLomographyHovered ? -60 : 0,
                   rotate: isLomographyHovered ? -5 : 0, 
                   scale: isLomographyHovered ? 1 : 0.75 
                 }}
                 transition={{ type: "spring", stiffness: 300, damping: 25 }}
              />
              <motion.img loading="lazy" decoding="async"
                 className="pointer-events-none absolute shadow-2xl w-24 sm:w-32 md:w-40 lg:w-48 rounded-xl"
                 alt="Portada central de Lomography seleccionada como Foto del día"
                 src={ASSETS.Lomo3}
                 initial={false}
                 animate={{ 
                   opacity: isLomographyHovered ? 1 : 0,
                   x: isLomographyHovered ? 0 : 0,
                   y: isLomographyHovered ? -60 : 0,
                   rotate: isLomographyHovered ? 0 : 0, 
                   scale: isLomographyHovered ? 1.1 : 0.75 
                 }}
                 transition={{ type: "spring", stiffness: 300, damping: 25, delay: isLomographyHovered ? 0.05 : 0 }}
              />
              <motion.img loading="lazy" decoding="async"
                 className="pointer-events-none absolute shadow-2xl w-24 sm:w-32 md:w-40 lg:w-48 rounded-xl"
                 alt="Portada de Lomography seleccionada como Foto del mes"
                 src={ASSETS.Lomo2}
                 initial={false}
                 animate={{ 
                   opacity: isLomographyHovered ? 1 : 0,
                   x: isLomographyHovered ? "105%" : 0,
                   y: isLomographyHovered ? -60 : 0,
                   rotate: isLomographyHovered ? 5 : 0, 
                   scale: isLomographyHovered ? 1 : 0.75 
                 }}
                 transition={{ type: "spring", stiffness: 300, damping: 25, delay: isLomographyHovered ? 0.1 : 0 }}
              />
            </div>
          </RevealOnScroll>
        </div>
      </RevealOnScroll>

      {/* Sección Skills */}
      <RevealOnScroll
        as="section"
        distance={36}
        duration={650}
        threshold={0.12}
        className="max-w-5xl mx-auto flex flex-col items-center z-40 px-4"
      >
        <RevealOnScroll as="h1" delay={50} distance={20} className="text-xl text-text">
          Mis skills:
        </RevealOnScroll>

        <div className="grid grid-cols-2 md:grid-cols-3 gap-4 md:gap-8 my-8 md:my-10 w-full">
          {[
            {
              label: "Dirección",
              icon: "material-symbols:movie-outline-rounded",
              percent: 80,
              description: (
                <>
                  Dirección de cortometrajes premiados (<strong>'Gazpachuelo'</strong>, <strong>'OutS1d3'</strong>) y <strong>coordinación de equipos</strong>, puesta en escena y rodaje desde el guion.
                </>
              )
            },
            {
              label: "Fotografía analógica + digital",
              icon: "material-symbols:camera-roll-outline-rounded",
              percent: 90,
              description: (
                <>
                  Disparo en <strong>35mm y formato digital</strong>: foto fija de rodaje, <strong>portadas de revista</strong> y selección como <strong>Foto del Día y del Mes</strong> en Lomography.
                </>
              )
            },
            {
              label: "Creatividad",
              icon: "material-symbols:lightbulb-2-outline-rounded",
              percent: 100,
              description: (
                <>
                  <strong>Conceptualización visual</strong>, dirección de arte e <strong>identidad estética</strong> para videoclips, cortometrajes y proyectos culturales.
                </>
              )
            },
            {
              label: "Edición foto + vídeo",
              icon: "material-symbols:edit-outline-rounded",
              percent: 70,
              description: (
                <>
                  <strong>Montaje narrativo</strong>, edición de piezas <strong>BTS en Mini DV</strong>, revelado y <strong>retoque digital</strong> cuidando el ritmo y el color.
                </>
              )
            },
            {
              label: "Social media",
              icon: "material-symbols:animated-images-outline-rounded",
              percent: 95,
              description: (
                <>
                  <strong>Nativa digital</strong>: estrategia de contenidos, creación de formatos dinámicos y <strong>gestión de comunidades</strong> de <strong>más de 70.000 seguidores</strong>.
                </>
              )
            },
            {
              label: "Publicidad",
              icon: "material-symbols:connect-without-contact-outline-rounded",
              percent: 74,
              description: (
                <>
                  <strong>Campañas visuales</strong>, fotografía promocional para <strong>lanzamientos musicales</strong> y comunicación creativa orientada a <strong>audiencias jóvenes</strong>.
                </>
              )
            },
          ].map((skill, idx) => (
            <RevealOnScroll
              key={skill.label}
              delay={80 + idx * 70}
              distance={28}
              duration={600}
              className="flex justify-center"
            >
              <SkillCircle
                label={skill.label}
                icon={skill.icon}
                percent={skill.percent}
                description={skill.description}
              />
            </RevealOnScroll>
          ))}
        </div>

        <RevealOnScroll
          delay={300}
          distance={24}
          duration={600}
          className="flex justify-center w-full mt-4"
        >
          <FancyButton
            label="Descargar CV"
            icon={
              <Icon
                icon="material-symbols:download-2-outline-rounded"
                width="24"
                height="24"
                className="text-current"
              />
            }
          />
        </RevealOnScroll>
      </RevealOnScroll>
    </>
  );
}