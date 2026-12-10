import { Icon } from '@iconify/react';
import FancyButton from '../components/FancyButton';
import MrPotato from '../components/MrPotato';
import { ASSETS, getXariSrcSet, getLomoSrcSet } from '../constants/assets';
import { motion } from 'framer-motion';
import React, { useMemo, useRef, useState } from 'react';
import WorkLink from '../components/WorkLink';
import RevealOnScroll from '../components/RevealOnScroll';
import {
  BarcodeTag,
  HandDrawnCircleSvg,
  HandDrawnUnderlineSvg,
  PaperclipSvg,
  PostageStampBadge,
  PushpinSvg,
} from '../components/ArchivalAccents';
import { useLanguage } from '../context/LanguageContext';

export default function About() {
  const { lang, t } = useLanguage();
  const containerRef = useRef(null);
  const lomographyRef = useRef(null);
  const [isLomographyHovered, setIsLomographyHovered] = useState(false);

  const toolsAndGear = useMemo(
    () => [
      {
        index: '01.',
        group: t('Edición y Color', 'Editing & Color'),
        summary:
          lang === 'en' ? (
            <>
              <strong>Narrative editing</strong>, audiovisual pacing, <strong>color grading</strong>, and motion graphics for cultural pieces and music videos.
            </>
          ) : (
            <>
              <strong>Montaje narrativo</strong>, ritmo audiovisual, <strong>etalonaje</strong> y grafismo para piezas culturales y videoclips.
            </>
          ),
        items: ['DaVinci Resolve', 'Adobe Premiere Pro', 'After Effects'],
      },
      {
        index: '02.',
        group: t('Fotografía y Revelado', 'Photography & Lab'),
        summary:
          lang === 'en' ? (
            <>
              <strong>Digital developing</strong>, color finishing, film scanning, and <strong>photographic archive</strong> curation.
            </>
          ) : (
            <>
              <strong>Revelado digital</strong>, tratamiento de color, digitalización y catalogación de <strong>archivo fotográfico</strong>.
            </>
          ),
        items: [
          'Adobe Lightroom',
          'Adobe Photoshop',
          t('Archivo 35mm', '35mm Archive'),
        ],
      },
      {
        index: '03.',
        group: t('Cámaras y Formatos', 'Cameras & Formats'),
        summary:
          lang === 'en' ? (
            <>
              Hybrid workflow spanning <strong>analog film</strong>, <strong>digital cinema</strong>, and vintage tape textures for behind-the-scenes.
            </>
          ) : (
            <>
              Trabajo híbrido entre <strong>película analógica</strong>, <strong>cine digital</strong> y textura vintage para making of.
            </>
          ),
        items: [
          t('Analógico 35mm', '35mm Film'),
          t('Mirrorless & Cine Digital', 'Mirrorless & Digital Cinema'),
          'Mini DV (BTS)',
        ],
      },
      {
        index: '04.',
        group: t('Producción y Contenido', 'Production & Content'),
        summary:
          lang === 'en' ? (
            <>
              <strong>Technical shoot planning</strong>, <strong>location sound</strong> recording, and social media editorial strategy.
            </>
          ) : (
            <>
              <strong>Planificación técnica</strong> de rodajes, registro de <strong>audio en set</strong> y estrategia editorial en redes.
            </>
          ),
        items: [
          t('Guion y escaletas', 'Scripts & rundowns'),
          t('Sonido directo', 'Location sound'),
          t('Analítica Social Media', 'Social Media Analytics'),
        ],
      },
    ],
    [lang, t]
  );

  const onSetRoles = useMemo(
    () => [
      {
        index: '01.',
        title: t('Dirección y Dirección Creativa', 'Directing & Creative Direction'),
        detail:
          lang === 'en' ? (
            <>
              <strong>Visual concept</strong> development, screenwriting, <strong>staging</strong>, and directing talent for short films, music videos, and cultural projects.
            </>
          ) : (
            <>
              Desarrollo de <strong>concepto visual</strong>, guion, <strong>puesta en escena</strong> y dirección de actores para cortometrajes, videoclips y piezas culturales.
            </>
          ),
      },
      {
        index: '02.',
        title: t('Producción y Dirección de Arte', 'Production & Art Direction'),
        detail:
          lang === 'en' ? (
            <>
              <strong>Cross-department coordination</strong>, set planning, and visual cohesion on set (<strong>Best Art Direction</strong> winner at <strong>Festival ADN 2025</strong>).
            </>
          ) : (
            <>
              <strong>Coordinación entre departamentos</strong>, planificación de set y coherencia estética en rodaje (ganadora a <strong>Mejor Dirección de Arte</strong> en <strong>Festival ADN 2025</strong>).
            </>
          ),
      },
      {
        index: '03.',
        title: t('Operación de Cámara, Foto Fija y BTS', 'Camera Op, Still Photography & BTS'),
        detail:
          lang === 'en' ? (
            <>
              <strong>On-set still photography</strong> on 35mm and digital, <strong>editorial covers</strong>, music video camera work, and <strong>Mini DV</strong> making-of pieces.
            </>
          ) : (
            <>
              <strong>Foto fija de rodaje</strong> en 35mm y digital, <strong>portadas editoriales</strong>, cámara en videoclips y piezas de making of en formato <strong>Mini DV</strong>.
            </>
          ),
      },
      {
        index: '04.',
        title: t('Contenido Digital y Social Media', 'Digital Content & Social Media'),
        detail:
          lang === 'en' ? (
            <>
              <strong>Promotional campaigns</strong>, native digital formats, and community management for audiences of <strong>over 70,000 followers</strong>.
            </>
          ) : (
            <>
              Creación de <strong>campañas promocionales</strong>, formatos nativos y gestión de comunidades de <strong>más de 70.000 seguidores</strong>.
            </>
          ),
      },
    ],
    [lang, t]
  );

  const skills = useMemo(
    () =>
      lang === 'en'
        ? [
            'Directing',
            'Production',
            '35mm & Digital Photo',
            'Still Photography',
            'Camera Operation',
            'Location Sound',
            'BTS / Making Of',
            'Art Direction',
            'Creative Direction',
            'Video Editing',
            'Post-Production',
            'Content Creation',
            'Social Media',
            'Screenwriting',
          ]
        : [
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
          ],
    [lang]
  );

  const handleMouseEnter = () => setIsLomographyHovered(true);
  const handleMouseLeave = () => setIsLomographyHovered(false);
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
        className="max-w-5xl mx-auto px-6 pt-24 md:pt-28"
      >
        <div className="flex flex-col md:flex-row items-center justify-between gap-8 md:gap-10 w-full">
          <RevealOnScroll
            direction="left"
            distance={36}
            duration={650}
            delay={60}
            className="w-full md:w-[44%] mx-auto"
          >
            {/* Polaroid / Archival Print Frame around Interactive Portrait */}
            <div className="stamp-frame p-3 sm:p-4 md:-rotate-[1.4deg] hover:rotate-0 relative">
              <span className="tape-strip tape-tl" aria-hidden="true" />
              <PaperclipSvg className="w-7 h-14 text-[#111111] dark:text-[#FFE600] absolute -top-7 right-6 z-30 rotate-6" />

              <div ref={containerRef} className="relative w-full rounded-lg overflow-hidden border border-[#111111]/30 dark:border-[#E5E5E5]/30">
                <img
                  loading="eager"
                  fetchPriority="high"
                  decoding="async"
                  src={ASSETS.xari}
                  srcSet={getXariSrcSet()}
                  sizes="(max-width: 768px) 90vw, 450px"
                  alt={t('Retrato de Chari Li', 'Portrait of Chari Li')}
                  className="h-full w-full block"
                />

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

              {/* Polaroid Bottom Archival Caption Strip */}
              <div
                aria-hidden="true"
                className="flex items-center justify-between gap-2 pt-3 mt-2 border-t border-dashed border-[#33333D] dark:border-[#D4D4DC] text-text"
              >
                <div className="flex flex-col">
                  <span className="archival-mono text-[10px] tracking-[0.2em] uppercase text-[#33333D] dark:text-[#E5E5E5] font-semibold">
                    {t('FIG. 01 · RETRATO', 'FIG. 01 · PORTRAIT')}
                  </span>
                  <span className="archival-mono text-[11px] font-bold tracking-wider text-text">
                    MÁLAGA ➔ MADRID
                  </span>
                </div>
                <PostageStampBadge year="35MM" label="CHARI LI" />
              </div>
            </div>
          </RevealOnScroll>

          {/* Archival Notebook / Binder Sheet Bio Card */}
          <div className="archival-binder-sheet relative flex w-full md:w-[56%] overflow-hidden">
            <span className="tape-strip tape-tr hidden sm:block" aria-hidden="true" />
            {/* Perforated Binder Margin Strip */}
            <div
              aria-hidden="true"
              className="archival-binder-holes w-7 sm:w-9 shrink-0 border-r border-dashed border-[#33333D] dark:border-[#D4D4DC] bg-text/[0.04]"
            />

            <div className="p-6 sm:p-8 font-body text-[15px] sm:text-base leading-relaxed w-full text-left space-y-4">
              <div
                aria-hidden="true"
                className="flex flex-wrap items-center justify-between gap-2 pb-3 border-b border-dashed border-[#33333D] dark:border-[#D4D4DC] text-[#33333D] dark:text-[#E5E5E5]"
              >
                <span className="archival-mono text-[10px] font-semibold tracking-[0.2em] uppercase">
                  {t('DOSSIER PERSONAL', 'PERSONAL DOSSIER')}
                </span>
                <BarcodeTag code="BIO-AXARQUIA" />
              </div>

              <div className="relative inline-block">
                <RevealOnScroll as="h1" delay={100} distance={24} className="text-3xl sm:text-4xl font-heading font-bold text-text">
                  {t('¡Hola! Soy Chari Li,', 'Hi! I’m Chari Li,')}
                </RevealOnScroll>
                <HandDrawnUnderlineSvg className="w-full h-3 text-primary mt-0.5" />
              </div>

              {lang === 'en' ? (
                <>
                  <RevealOnScroll as="p" delay={170} distance={24} className="text-text">
                    born in <strong>Málaga</strong> and raised in <strong>Torre del Mar</strong>, a coastal town in the Axarquía region of southern Spain.
                  </RevealOnScroll>
                  <RevealOnScroll as="p" delay={240} distance={24} className="text-text">
                    While studying <strong>Audiovisual Communication</strong> in <strong>Madrid</strong>, I’ve constantly explored and grown professionally across different creative fields.
                  </RevealOnScroll>
                  <RevealOnScroll as="p" delay={310} distance={24} className="text-text">
                    A <strong>digital native</strong>, I’ve been immersed in internet culture from a young age—managing accounts and online communities of <strong>over 70,000 followers</strong> alongside my team.
                  </RevealOnScroll>
                  <RevealOnScroll as="p" delay={380} distance={24} className="text-text">
                    I’m always excited to jump into new roles and gain experience in the worlds I love. You never stop learning about <strong>film, television, radio, live shows…</strong>
                  </RevealOnScroll>
                </>
              ) : (
                <>
                  <RevealOnScroll as="p" delay={170} distance={24} className="text-text">
                    nací en <strong>Málaga</strong> y crecí en <strong>Torre del Mar</strong>, un pueblo en la costa de la Axarquía.
                  </RevealOnScroll>
                  <RevealOnScroll as="p" delay={240} distance={24} className="text-text">
                    Durante los años en los que estudié <strong>Comunicación Audiovisual</strong> en <strong>Madrid</strong>, no he parado
                    de desarrollarme profesionalmente en diferentes campos.
                  </RevealOnScroll>
                  <RevealOnScroll as="p" delay={310} distance={24} className="text-text">
                    <strong>Nativa en redes sociales</strong>, desde muy joven he estado en contacto con el mundo del
                    internet, llegando a gestionar junto a mi equipo cuentas y comunidades de <strong>más de
                    70.000 seguidores</strong>.
                  </RevealOnScroll>
                  <RevealOnScroll as="p" delay={380} distance={24} className="text-text">
                    Estoy dispuesta a trabajar y desempeñar distintos cargos para ganar experiencia en los
                    mundos que me apasionan. Nunca se termina de aprender sobre <strong>cine, televisión, radio,
                    espectáculos…</strong>
                  </RevealOnScroll>
                </>
              )}
            </div>
          </div>
        </div>
      </RevealOnScroll>

      {/* Sección de trayectoria — 3 Tarjetas limpias (sin numeración) */}
      <RevealOnScroll
        as="section"
        distance={36}
        duration={650}
        threshold={0.1}
        aria-label={t('Reconocimientos, habilidades y menciones', 'Awards, skills, and mentions')}
        className="max-w-6xl mx-auto px-6 my-16 md:my-28"
      >
        <div
          className="grid grid-cols-1 md:grid-cols-3 items-stretch gap-7 lg:gap-8 w-full"
          role="list"
          aria-label={t('Tarjetas de trayectoria profesional', 'Career highlight cards')}
        >
          {/* CARD 1: Reconocimientos */}
          <RevealOnScroll
            as="article"
            delay={60}
            distance={36}
            duration={650}
            className="card scrapbook-card-left relative group"
            aria-labelledby="card-title-premios"
            aria-describedby="card-desc-premios"
            role="listitem"
            tabIndex={0}
          >
            <PaperclipSvg className="w-6 h-12 text-[#111111] dark:text-[#FFE600] absolute -top-6 right-6 z-30 -rotate-6" />
            <div
              aria-hidden="true"
              className="w-full flex items-center justify-between pb-2.5 border-b border-dashed border-[#33333D] dark:border-[#D4D4DC] archival-mono text-xs font-semibold tracking-wider uppercase text-[#33333D] dark:text-[#E5E5E5]"
            >
              <span>{t('Reconocimientos', 'Awards')}</span>
              <span>ADN · FICG</span>
            </div>
            <h2 id="card-title-premios" className="sr-only">
              {t('Reconocimientos y selecciones en festivales de cine', 'Film festival awards and selections')}
            </h2>
            <p id="card-desc-premios" className="sr-only">
              {t(
                'Tarjeta interactiva con enlaces a los cortometrajes premiados Gazpachuelo y OutS1d3.',
                'Interactive card with links to the award-winning short films Gazpachuelo and OutS1d3.'
              )}
            </p>
            <div
              className="w-16 h-16 rounded-full bg-primary text-[#000000] flex items-center justify-center shrink-0 shadow-sm border border-[#111111]"
              aria-hidden="true"
            >
              <Icon
                icon="material-symbols:trophy-outline-rounded"
                width="34"
                height="34"
              />
            </div>

            <div className="relative z-50 flex flex-col items-center justify-center flex-1 w-full gap-4">
              <div className="flex flex-col items-center gap-1.5">
                <WorkLink
                  className="font-heading text-current"
                  href="https://www.youtube.com/watch?v=KA-7mkDLY28"
                  aria-label={t(
                    'Ver cortometraje Gazpachuelo en YouTube (se abre en una nueva pestaña)',
                    'Watch short film Gazpachuelo on YouTube (opens in new tab)'
                  )}
                >
                  'Gazpachuelo'
                </WorkLink>
                <p className="text-[15px] sm:text-base text-center break-words leading-relaxed">
                  {lang === 'en' ? (
                    <>
                      <strong>Best Short Film</strong> at <strong>Festival ADN 2023</strong>. Official selection and screening at the <strong>Guadalajara International Film Festival (Mexico)</strong>.
                    </>
                  ) : (
                    <>
                      Categoría <strong>Mejor Corto</strong> en el <strong>Festival ADN 2023</strong>. Presentado y participando en el <strong>Festival Internacional de Cine en Guadalajara (México)</strong>.
                    </>
                  )}
                </p>
              </div>
              <div className="flex flex-col items-center gap-1.5 pt-3 border-t border-dashed border-[#33333D] dark:border-[#D4D4DC] w-full">
                <WorkLink
                  className="font-heading text-current"
                  href="https://www.instagram.com/festivaladn/p/DITnXBNI4z6/?hl=en"
                  aria-label={t(
                    'Ver publicación sobre el premio a OutS1d3 en Instagram (se abre en una nueva pestaña)',
                    'View Instagram post about OutS1d3 award (opens in new tab)'
                  )}
                >
                  "OutS1d3"
                </WorkLink>
                <p className="text-[15px] sm:text-base text-center break-words leading-relaxed">
                  {lang === 'en' ? (
                    <>
                      <strong>Direction & production</strong> department coordination; winner of <strong>Best Art Direction</strong> at <strong>Festival ADN 2025</strong>.
                    </>
                  ) : (
                    <>
                      Coordinación en departamentos de <strong>dirección y producción</strong>, ganador a <strong>mejor dirección de arte</strong> en el <strong>Festival ADN 2025</strong>.
                    </>
                  )}
                </p>
              </div>
            </div>
          </RevealOnScroll>

          {/* CARD 2: Habilidades */}
          <RevealOnScroll
            as="article"
            delay={180}
            distance={36}
            duration={650}
            className="card scrapbook-card-center relative group"
            aria-labelledby="card-title-disciplinas"
            aria-describedby="card-desc-disciplinas"
            role="listitem"
            tabIndex={0}
          >
            <span className="tape-strip tape-top-center" aria-hidden="true" />
            <div
              aria-hidden="true"
              className="w-full flex items-center justify-between pb-2.5 border-b border-dashed border-[#33333D] dark:border-[#D4D4DC] archival-mono text-xs font-semibold tracking-wider uppercase text-[#33333D] dark:text-[#E5E5E5]"
            >
              <span>{t('Habilidades', 'Skills')}</span>
              <span>{t('Crew & Arte', 'Crew & Art')}</span>
            </div>
            <h2 id="card-title-disciplinas" className="sr-only">
              {t('Habilidades y especialidades audiovisuales', 'Audiovisual skills and specialties')}
            </h2>
            <p id="card-desc-disciplinas" className="sr-only">
              {t(
                'Listado de roles y funciones audiovisuales que desempeño en rodajes, fotografía y creación digital.',
                'List of audiovisual roles and disciplines across film sets, photography, and digital creation.'
              )}
            </p>
            <div
              className="w-16 h-16 rounded-full bg-primary text-[#000000] flex items-center justify-center shrink-0 shadow-sm border border-[#111111]"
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
              aria-label={t('Especialidades que realizo', 'Specialties')}
              className="relative z-50 flex flex-wrap justify-center items-center content-center gap-2.5 flex-1 w-full list-none p-0 m-0"
            >
              {skills.map((skill) => (
                <li
                  key={skill}
                  role="listitem"
                  className="pill hover:scale-105 hover:-rotate-1"
                >
                  {skill}
                </li>
              ))}
            </ul>
          </RevealOnScroll>

          {/* CARD 3: Menciones (Chincheta clásica clavada en el borde superior) */}
          <RevealOnScroll
            as="article"
            delay={300}
            distance={36}
            duration={650}
            className="card scrapbook-card-right group relative"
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
            <PushpinSvg className="w-11 h-12 absolute -top-5 left-1/2 -translate-x-1/2 z-30" />
            <div
              aria-hidden="true"
              className="w-full flex items-center justify-between pb-2.5 border-b border-dashed border-[#33333D] dark:border-[#D4D4DC] archival-mono text-xs font-semibold tracking-wider uppercase text-[#33333D] dark:text-[#E5E5E5]"
            >
              <span>{t('Menciones', 'Mentions')}</span>
              <span>SER · Lomo</span>
            </div>
            <h2 id="card-title-prensa" className="sr-only">
              {t('Menciones en prensa y destacados en Lomography', 'Press features and Lomography highlights')}
            </h2>
            <p id="card-desc-prensa" className="sr-only">
              {t(
                'Tarjeta interactiva con entrevista en Cadena SER y galería destacada en Lomography.',
                'Interactive card featuring Cadena SER press interview and Lomography featured photos.'
              )}
            </p>
            <div
              ref={lomographyRef}
              className="w-16 h-16 rounded-full bg-primary text-[#000000] flex items-center justify-center shrink-0 shadow-sm border border-[#111111]"
              aria-hidden="true"
            >
              <Icon
                icon="material-symbols:menu-book-outline-rounded"
                width="34"
                height="34"
              />
            </div>

            <div className="relative z-50 flex flex-col items-center justify-center flex-1 w-full gap-4">
              <div className="flex flex-col items-center justify-center w-full gap-1.5">
                <WorkLink
                  className="font-heading text-current"
                  href="https://cadenaser.com/nacional/2023/06/21/dos-cortometrajes-universitarios-espanoles-en-el-programa-oficial-del-festival-internacional-de-cine-de-guadalajara-cadena-ser/"
                  aria-label={t(
                    'Leer artículo en Cadena SER sobre la selección en el Festival Internacional de Cine de Guadalajara (se abre en una nueva pestaña)',
                    'Read Cadena SER article about the Guadalajara International Film Festival selection (opens in new tab)'
                  )}
                >
                  Cadena Ser
                </WorkLink>

                <p className="text-[15px] sm:text-base text-center font-bodyItalic leading-relaxed">
                  {lang === 'en' ? (
                    <>
                      "Presenting a project in Mexico that reflects <strong>my homeland, Andalusia</strong>, and bringing <strong>Gazpachuelo</strong> to a prestigious festival like <strong>FICG</strong> is a dream come true for me and my team." —Chari Li
                    </>
                  ) : (
                    <>
                      "Presentar en México un proyecto que refleja <strong>mi tierra, Andalucía</strong>, y exportar <strong>Gazpachuelo</strong> a un festival de prestigio como el <strong>FICG</strong>, es todo un sueño para mí y mi equipo." -Chari Li
                    </>
                  )}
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
                className="relative z-10 flex flex-col items-center justify-center w-full pt-3 border-t border-dashed border-[#33333D] dark:border-[#D4D4DC]"
              >
                <WorkLink
                  className="font-heading block text-center mb-1 relative text-current"
                  href="https://www.lomography.com/homes/charili/photos?order=trending"
                  aria-label={t(
                    'Ver perfil de fotografía analógica en Lomography',
                    'View analog photography profile on Lomography'
                  )}
                >
                  Lomography
                </WorkLink>

                <p
                  id="lomography-hover-hint"
                  className="text-[15px] sm:text-base text-center break-words leading-relaxed relative"
                >
                  {lang === 'en' ? (
                    <>
                      Featured as <strong>Photo of the Day</strong> and <strong>Photo of the Month</strong> on Lomography.
                    </>
                  ) : (
                    <>
                      Seleccionada <strong>foto del día</strong> y <strong>foto del mes</strong> en Lomography.
                    </>
                  )}
                </p>
                <span className="sr-only" aria-live="polite">
                  {isLomographyHovered
                    ? t(
                        'Mostrando vista previa de tres portadas seleccionadas en Lomography.',
                        'Showing preview of three featured photos on Lomography.'
                      )
                    : ''}
                </span>
              </div>
            </div>

            {/* Compact fanned Lomography hover preview (stays strictly within viewport bounds — zero horizontal scrollbar) */}
            <div
              id="lomography-floating-previews"
              role="group"
              aria-label={t('Vista previa de portadas destacadas en Lomography', 'Lomography featured photos preview')}
              aria-hidden={!isLomographyHovered}
              className="absolute inset-0 flex justify-center items-center pointer-events-none z-50"
            >
              <motion.img
                decoding="async"
                className="pointer-events-none absolute shadow-2xl w-24 sm:w-28 md:w-32 lg:w-36 rounded-xl border border-[#111111]/40"
                alt={t('Portada de Lomography seleccionada como Foto de la semana', 'Lomography Photo of the Week feature')}
                src={ASSETS.Lomo1}
                srcSet={getLomoSrcSet(ASSETS.Lomo1)}
                sizes="(max-width: 640px) 96px, 144px"
                initial={false}
                animate={{
                  opacity: isLomographyHovered ? 1 : 0,
                  x: isLomographyHovered ? '-62%' : 0,
                  y: isLomographyHovered ? -74 : 0,
                  rotate: isLomographyHovered ? -7 : 0,
                  scale: isLomographyHovered ? 1 : 0.75,
                }}
                transition={{ type: 'spring', stiffness: 300, damping: 25 }}
              />
              <motion.img
                decoding="async"
                className="pointer-events-none absolute shadow-2xl w-24 sm:w-28 md:w-32 lg:w-36 rounded-xl border border-[#111111]/40"
                alt={t('Portada central de Lomography seleccionada como Foto del día', 'Lomography Photo of the Day feature')}
                src={ASSETS.Lomo3}
                srcSet={getLomoSrcSet(ASSETS.Lomo3)}
                sizes="(max-width: 640px) 96px, 144px"
                initial={false}
                animate={{
                  opacity: isLomographyHovered ? 1 : 0,
                  x: 0,
                  y: isLomographyHovered ? -86 : 0,
                  rotate: 0,
                  scale: isLomographyHovered ? 1.08 : 0.75,
                }}
                transition={{ type: 'spring', stiffness: 300, damping: 25, delay: isLomographyHovered ? 0.05 : 0 }}
              />
              <motion.img
                decoding="async"
                className="pointer-events-none absolute shadow-2xl w-24 sm:w-28 md:w-32 lg:w-36 rounded-xl border border-[#111111]/40"
                alt={t('Portada de Lomography seleccionada como Foto del mes', 'Lomography Photo of the Month feature')}
                src={ASSETS.Lomo2}
                srcSet={getLomoSrcSet(ASSETS.Lomo2)}
                sizes="(max-width: 640px) 96px, 144px"
                initial={false}
                animate={{
                  opacity: isLomographyHovered ? 1 : 0,
                  x: isLomographyHovered ? '62%' : 0,
                  y: isLomographyHovered ? -74 : 0,
                  rotate: isLomographyHovered ? 7 : 0,
                  scale: isLomographyHovered ? 1 : 0.75,
                }}
                transition={{ type: 'spring', stiffness: 300, damping: 25, delay: isLomographyHovered ? 0.1 : 0 }}
              />
            </div>
          </RevealOnScroll>
        </div>
      </RevealOnScroll>

      {/* Sección Herramientas, Equipo y Roles en Rodaje */}
      <RevealOnScroll
        as="section"
        distance={36}
        duration={650}
        threshold={0.12}
        aria-label={t('Herramientas, equipo y roles en rodaje', 'Tools, gear, and on-set roles')}
        className="max-w-6xl mx-auto flex flex-col items-center z-40 px-6 pb-8"
      >
        <p className="archival-mono text-xs font-semibold uppercase tracking-[0.2em] text-[#33333D] dark:text-[#E5E5E5] mb-2">
          {t('Ficha técnica · Flujo de trabajo', 'Tech Sheet · Workflow')}
        </p>
        <div className="relative inline-flex items-center justify-center px-8 py-2 mb-10">
          <HandDrawnCircleSvg className="absolute inset-0 w-full h-full text-primary" />
          <RevealOnScroll as="h2" delay={50} distance={20} className="relative z-10 text-2xl sm:text-3xl font-heading text-text text-center">
            {t('Herramientas y Rodaje', 'Tools & On-Set')}
          </RevealOnScroll>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 items-stretch gap-6 md:gap-8 w-full mb-10">
          {/* Bloque 1: Herramientas y Equipo */}
          <div className="rounded-[12px] border border-[#111111] dark:border-[#E5E5E5] bg-background p-6 sm:p-8 flex flex-col shadow-[4px_5px_0_rgba(0,0,0,0.12)] dark:shadow-[4px_5px_0_rgba(255,230,0,0.16)]">
            <div className="flex items-center justify-between gap-3 pb-4 mb-6 border-b border-dashed border-[#33333D] dark:border-[#D4D4DC]">
              <div className="flex items-center gap-3">
                <span
                  aria-hidden="true"
                  className="w-10 h-10 rounded-full bg-primary text-[#000000] border border-[#111111] inline-flex items-center justify-center shrink-0"
                >
                  <Icon icon="material-symbols:camera-roll-outline-rounded" width="22" height="22" />
                </span>
                <h3 className="font-heading text-xl sm:text-2xl text-text">
                  {t('Herramientas y Equipo', 'Tools & Gear')}
                </h3>
              </div>
              <span className="archival-mono text-xs font-semibold text-[#33333D] dark:text-[#E5E5E5] uppercase tracking-wider hidden sm:inline">
                {t('Software & Analógico', 'Software & Analog')}
              </span>
            </div>

            <div className="space-y-5 flex-1">
              {toolsAndGear.map((block) => (
                <div
                  key={block.index}
                  className="pb-4 border-b border-[#33333D]/25 dark:border-[#D4D4DC]/25 last:border-b-0 last:pb-0"
                >
                  <div className="flex items-baseline gap-2.5 mb-1.5">
                    <span className="archival-mono text-xs font-bold bg-[#111111] text-[#FFE600] dark:bg-[#FFE600] dark:text-[#000000] px-1.5 py-0.5 rounded tabular-nums shrink-0">
                      {block.index}
                    </span>
                    <h4 className="font-heading text-base sm:text-lg text-text">
                      {block.group}
                    </h4>
                  </div>
                  <p className="font-body text-[14.5px] sm:text-[15px] text-[#33333D] dark:text-[#E5E5E5] leading-relaxed pl-0 sm:pl-9 mb-2.5">
                    {block.summary}
                  </p>
                  <ul className="flex flex-wrap gap-2 list-none p-0 m-0 pl-0 sm:pl-9">
                    {block.items.map((item) => (
                      <li
                        key={item}
                        className="archival-mono text-xs font-semibold px-2.5 py-1 rounded-md border border-[#33333D]/55 dark:border-[#D4D4DC]/55 bg-text/[0.04] text-text"
                      >
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>

            <div className="mt-6 pt-4 border-t border-dashed border-[#33333D] dark:border-[#D4D4DC] flex flex-wrap items-center justify-between gap-2 text-xs archival-mono">
              <span className="uppercase tracking-[0.16em] font-bold text-text dark:text-[#FFE600]">
                {t('Formatos de entrega', 'Delivery formats')}
              </span>
              <span className="text-[#33333D] dark:text-[#E5E5E5] font-semibold">
                {t('35mm · Cine Digital 4K · Mini DV · 9:16', '35mm · 4K Digital Cinema · Mini DV · 9:16')}
              </span>
            </div>
          </div>

          {/* Bloque 2: Roles en Rodaje */}
          <div className="rounded-[12px] border border-[#111111] dark:border-[#E5E5E5] bg-background p-6 sm:p-8 flex flex-col shadow-[4px_5px_0_rgba(0,0,0,0.12)] dark:shadow-[4px_5px_0_rgba(255,230,0,0.16)]">
            <div className="flex items-center justify-between gap-3 pb-4 mb-6 border-b border-dashed border-[#33333D] dark:border-[#D4D4DC]">
              <div className="flex items-center gap-3">
                <span
                  aria-hidden="true"
                  className="w-10 h-10 rounded-full bg-primary text-[#000000] border border-[#111111] inline-flex items-center justify-center shrink-0"
                >
                  <Icon icon="material-symbols:movie-outline-rounded" width="22" height="22" />
                </span>
                <h3 className="font-heading text-xl sm:text-2xl text-text">
                  {t('Roles en Rodaje', 'On-Set Roles')}
                </h3>
              </div>
              <span className="archival-mono text-xs font-semibold text-[#33333D] dark:text-[#E5E5E5] uppercase tracking-wider hidden sm:inline">
                {t('Set & Postproducción', 'Set & Post-Production')}
              </span>
            </div>

            <div className="space-y-5 flex-1">
              {onSetRoles.map((role) => (
                <div
                  key={role.index}
                  className="pb-4 border-b border-[#33333D]/25 dark:border-[#D4D4DC]/25 last:border-b-0 last:pb-0"
                >
                  <div className="flex items-baseline gap-2.5 mb-1.5">
                    <span className="archival-mono text-xs font-bold bg-[#111111] text-[#FFE600] dark:bg-[#FFE600] dark:text-[#000000] px-1.5 py-0.5 rounded tabular-nums shrink-0">
                      {role.index}
                    </span>
                    <h4 className="font-heading text-base sm:text-lg text-text">
                      {role.title}
                    </h4>
                  </div>
                  <p className="font-body text-[15px] text-[#33333D] dark:text-[#E5E5E5] leading-relaxed pl-0 sm:pl-9">
                    {role.detail}
                  </p>
                </div>
              ))}
            </div>

            <div className="mt-6 pt-4 border-t border-dashed border-[#33333D] dark:border-[#D4D4DC] flex flex-wrap items-center justify-between gap-2 text-xs archival-mono">
              <span className="uppercase tracking-[0.16em] font-bold text-text dark:text-[#FFE600]">
                {t('Disponibilidad', 'Availability')}
              </span>
              <span className="text-[#33333D] dark:text-[#E5E5E5] font-semibold">
                {t('Madrid & Málaga · Rodajes y Foto Fija', 'Madrid & Málaga · Shoots & Stills')}
              </span>
            </div>
          </div>
        </div>

        <RevealOnScroll
          delay={220}
          distance={24}
          duration={600}
          className="flex justify-center w-full mt-2"
        >
          <FancyButton
            label={t('Descargar CV', 'Download CV')}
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