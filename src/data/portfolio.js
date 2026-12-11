const prefix = (dir, files) => files.map((f) => `${dir}/${f}.webp`);

const GALLERY_FILES = [
  '000005(1)', '000005', '000012(1)', '000013', '000017', '000026(1)',
  '006902', '007007', '007011', '007027', '026509.jgp', '026510', '026522',
  '026601', '026624', '026632', '083204', '083205', '284828', '284829',
  '285105', '285116', '285123', '476025', '602502', '602607', '602610',
  '863013', '863018', '863101', '907509', '941424', '941431', '944905',
  'IMG_5645', 'IMG_5701', 'IMG_5735', 'IMG_9575', 'IMG_9580',
  'Negative0-04-0A(1)', 'Negative0-09-09(1)', 'Negative0-10-10(1)',
  'Negative0-22-22(1)', 'Negative0-25-21A(1)', 'Negative0-32-32(1)(1)',
  'Negative0-32-32(1)', 'Negative0-40-40(1)',
];

const PROJECTS_MEDIA = {
  Gazpachuelo: prefix('/img/GAZPACHUELO', [
    '596b0024-91de-4245-8a9d-e3b36581695a', 'CARTEL_GANADOR',
    'IMG_5628', 'IMG_5642', 'IMG_5649', 'IMG_6691',
  ]),
  DURA: ['/img/DURA.webp'],
  Locurote: prefix('/img/LOCUROTE', ['Locurote_0', 'Locurote_2']),
  'Química-Averzzo + DeKé Magazine': prefix('/img/QUIMICA_AVERZZO', [
    '000009', '000012', '000015', '000016', '000021', '000024', '000026',
    '000027', '000030', '000031', '000035', '000036',
    'Escaner_20240105(2)', 'Escaner_20240105(5)',
  ]),
  'Nave Oliva': prefix('/img/NAVEOLIVA', [
    '009', '011', '012', '019', '020', '024', '027', '042', '044', '060', '062',
    '082', '102', '107', '114', '127', '137', '151', '162', '166', '174',
  ].map((n) => `NAVEOLIVA-${n}`)),
  'LA CORRIENTE (Making Of)': prefix('/img/LA_CORRIENTE_BTS', ['137218', '137223', '137225', '137227']),
  'Funked Up': prefix('/img/FUNKED_UP', ['863118', '907702', '907704']),
  'Randall Boggs': prefix('/img/RANDALL_BOGGS', ['806231', '806232', '806234']),
};

const GALLERY_FULL = prefix('/img/GALLERY', GALLERY_FILES);

export const ASSETS = {
  Email: '/img/CONTACT/Email.webp',
  Linkedin: '/img/CONTACT/Linkedin.webp',
  Lomography: '/img/CONTACT/Lomography.webp',
  Queso: '/img/CONTACT/Queso.webp',
  Sevenup: '/img/CONTACT/Sevenup.webp',
  DURA: '/img/DURA.webp',
  Gazpachuelo: '/img/GAZPACHUELO/CARTEL_GANADOR.webp',
  Graffiti_cursor: '/img/Graffiti_cursor.webp',
  HERO: '/img/HERO.webp',
  Lomo1: '/img/lomography/Lomo1.webp',
  Lomo2: '/img/lomography/Lomo2.webp',
  Lomo3: '/img/lomography/Lomo3.webp',
  xari: '/img/xari.webp',
  PROJECTS: PROJECTS_MEDIA,
  GALLERY: GALLERY_FULL,
  GALLERY_SM: GALLERY_FULL.map((s) => s.replace('/img/GALLERY/', '/img/GALLERY/sm/')),
  GALLERY_THUMBS: GALLERY_FULL.map((s) => s.replace('/img/GALLERY/', '/img/GALLERY/thumbs/')),
  PROJECT_SM: Object.fromEntries(
    Object.entries(PROJECTS_MEDIA).map(([k, list]) => [k, list.map((s) => s.replace('/img/', '/img/sm/'))])
  ),
  PROJECT_THUMBS: Object.fromEntries(
    Object.entries(PROJECTS_MEDIA).map(([k, list]) => [k, list.map((s) => s.replace('/img/', '/img/thumbs/'))])
  ),
};

export const getHeroSrcSet = () =>
  '/img/HERO-640w.webp 640w, /img/HERO-1024w.webp 1024w, /img/HERO.webp 1600w';

export const getXariSrcSet = () =>
  '/img/xari-400w.webp 400w, /img/xari-720w.webp 720w, /img/xari.webp 1080w';

export const getLomoSrcSet = (src) =>
  src ? `${src.replace('.webp', '-240w.webp')} 240w, ${src} 440w` : undefined;

export const getContactSrcSet = (src) =>
  src ? `${src.replace('.webp', '-600w.webp')} 600w, ${src} 1080w` : undefined;

export const FOOTER_LINKS = [
  { href: 'https://www.instagram.com/sevenupfresquito/', label: '@sevenupfresquito', image: ASSETS.Sevenup, key: '1' },
  { href: 'https://www.instagram.com/quesoenpolvo/', label: '@quesoenpolvo', image: ASSETS.Queso, key: '2' },
  { href: 'https://www.lomography.com/homes/charili/photos?order=trending', label: 'Lomography', image: ASSETS.Lomography, key: '3' },
  { href: 'https://www.linkedin.com/in/charili/', label: 'LinkedIn', image: ASSETS.Linkedin, key: '4' },
  { href: 'mailto:charidelafreedom@gmail.com', label: 'Email', image: ASSETS.Email, key: '5' },
];

export const MARQUEE_ICONS = [
  'material-symbols:photo-camera-outline-rounded',
  'material-symbols:movie-edit-outline-rounded',
  'material-symbols:theaters-rounded',
  'material-symbols:camera-outline-rounded',
  'material-symbols:mic-outline-rounded',
  'material-symbols:star-shine-outline-rounded',
  'material-symbols:photo-filter-rounded',
  'material-symbols:gallery-thumbnail-outline-rounded',
  'material-symbols:draw-abstract-outline',
  'material-symbols:wb-incandescent-outline-rounded',
  'material-symbols:dirty-lens-outline-rounded',
  'material-symbols:music-cast-rounded',
  'material-symbols:blur-on',
  'material-symbols:speed-camera-outline-rounded',
  'material-symbols:radio-outline-rounded',
  'material-symbols:extension-outline',
];

export const ALBUM_CATEGORY_IDS = ['all', 'bts', 'analog', 'portrait'];

const ALBUM_ROLL_RULES = [
  {
    match: ['Negative0-'],
    categoryId: 'analog',
    rollTitleEs: 'Negativo 35mm · Archivo Personal',
    rollTitleEn: '35mm Negative · Personal Archive',
    camera: 'Canon AE-1 · 50mm f/1.8',
    stockEs: 'Ilford HP5 Plus 400 · Escáner de negativos',
    stockEn: 'Ilford HP5 Plus 400 · Negative scan',
    location: 'Madrid',
  },
  {
    match: ['IMG_'],
    categoryId: 'bts',
    rollTitleEs: 'Rodaje en Set · Behind The Scenes',
    rollTitleEn: 'On Set · Behind The Scenes',
    camera: 'Canon EOS R · 35mm f/1.8',
    stockEs: 'Digital · ISO 800 · 1/250s',
    stockEn: 'Digital · ISO 800 · 1/250s',
    location: 'Madrid',
  },
  {
    match: ['0000'],
    categoryId: 'analog',
    rollTitleEs: 'Carrete Caducado 35mm',
    rollTitleEn: 'Expired 35mm Film Roll',
    camera: 'Olympus Mju-II · 35mm f/2.8',
    stockEs: 'Kodak Gold 200 · Película caducada',
    stockEn: 'Kodak Gold 200 · Expired film',
    location: 'Axarquía / Madrid',
  },
  {
    match: ['0265', '0266', '0069', '0070'],
    categoryId: 'portrait',
    rollTitleEs: 'Serie Retrato · Luz Natural',
    rollTitleEn: 'Portrait Series · Natural Light',
    camera: 'Olympus Mju-II · 35mm',
    stockEs: 'Kodak Portra 400 · ISO 400',
    stockEn: 'Kodak Portra 400 · ISO 400',
    location: 'Málaga / Madrid',
  },
  {
    match: ['863', '907', '941', '944'],
    categoryId: 'bts',
    rollTitleEs: 'Foto Fija & BTS · Videoclips',
    rollTitleEn: 'Stills & BTS · Music Videos',
    camera: 'Contax T2 · 38mm f/2.8',
    stockEs: 'CineStill 800T · ISO 800',
    stockEn: 'CineStill 800T · ISO 800',
    location: 'Film Set',
  },
  {
    match: ['284', '285', '083'],
    categoryId: 'portrait',
    rollTitleEs: 'Retratos Cotidianos · 35mm',
    rollTitleEn: 'Everyday Portraits · 35mm',
    camera: 'Canon AE-1 · 50mm f/1.8',
    stockEs: 'Kodak ColorPlus 200 · ISO 200',
    stockEn: 'Kodak ColorPlus 200 · ISO 200',
    location: 'Torre del Mar',
  },
];

const DEFAULT_ALBUM_META = {
  categoryId: 'analog',
  rollTitleEs: 'Carrete 35mm · Diarios de Luz',
  rollTitleEn: '35mm Roll · Light Diaries',
  camera: 'Olympus Mju-II · 35mm',
  stockEs: 'Fujifilm Superia 400 · ISO 400',
  stockEn: 'Fujifilm Superia 400 · ISO 400',
  location: 'Chari Li Archive',
};

export const ALBUM_IMAGES = ASSETS.GALLERY.map((src, i) => {
  const filename = src.split('/').pop() || '';
  const sm = ASSETS.GALLERY_SM[i] || ASSETS.GALLERY_THUMBS[i] || src;
  const thumb = ASSETS.GALLERY_THUMBS[i] || src;
  const meta = ALBUM_ROLL_RULES.find((r) => r.match.some((p) => filename.startsWith(p))) || DEFAULT_ALBUM_META;
  return {
    id: i,
    src,
    sm,
    thumb,
    srcSet: `${sm} 180w, ${thumb} 300w`,
    lightboxSrcSet: `${thumb} 300w, ${src} 1400w`,
    frame: `${String(i + 1).padStart(2, '0')}A`,
    ...meta,
  };
});

const buildProjectMedia = (key) => {
  const full = ASSETS.PROJECTS[key] || [];
  const thumbs = ASSETS.PROJECT_THUMBS[key] || [];
  const sms = ASSETS.PROJECT_SM[key] || [];
  return full.map((src, i) => {
    const sm = sms[i] || thumbs[i] || src;
    const thumb = thumbs[i] || src;
    return {
      type: 'image',
      src,
      sm,
      thumb,
      srcSet: `${sm} 400w, ${thumb} 720w`,
      fullSrcSet: `${sm} 400w, ${thumb} 720w, ${src} 1400w`,
    };
  });
};

const MEDIA_MAP = Object.fromEntries(
  Object.keys(PROJECTS_MEDIA).map((key) => [key, buildProjectMedia(key)])
);

export const PROJECT_CATEGORY_IDS = ['all', 'photo', 'film', 'creative', 'bts', 'production'];

export function getProjectsData(lang, t) {
  const isEn = lang === 'en';
  return [
    {
      id: 1,
      title: 'Gazpachuelo',
      year: 2023,
      format: t('Cortometraje de ficción', 'Narrative short film'),
      role: t('Dirección, Dirección Creativa y Producción', 'Directing, Creative Direction & Production'),
      mention: t(
        'Mejor Corto Festival ADN 2023 · Selección Oficial FICG',
        'Best Short Film Festival ADN 2023 · Official Selection FICG'
      ),
      categories: ['film', 'creative', 'production'],
      description: isEn
        ? [
            'A young woman from Málaga tries to cook her <strong>very first gazpachuelo</strong> in her <strong>student apartment</strong>, but her lack of experience and stubbornness keep her from even whisking the mayonnaise.',
            'Winner of <strong>Best Short Film at Festival ADN 2023</strong> and screened at the <strong>Guadalajara International Film Festival</strong> (FICG, Mexico).',
          ]
        : [
            'Una joven malagueña intenta cocinar su <strong>primer gazpachuelo</strong> en su <strong>piso de estudiantes</strong>, pero su poca experiencia y su terquedad hacen que ni siquiera consiga montar la mayonesa.',
            'Premio a <strong>Mejor Corto en Festival ADN 2023</strong> y proyectado en el <strong>Festival Internacional de Cine en Guadalajara</strong> (FICG, MEXICO).',
          ],
      media: MEDIA_MAP.Gazpachuelo,
      disciplines: isEn
        ? ['Director', 'Creative Direction', 'Audiovisual Production']
        : ['Directora', 'Dirección Creativa', 'Producción audiovisual'],
      link: 'https://www.youtube.com/watch?v=KA-7mkDLY28',
    },
    {
      id: 2,
      title: 'DURA',
      year: 2023,
      format: t('Videoclip · Rakky Ripper', 'Music video · Rakky Ripper'),
      role: t('Operación de cámara y Dirección Creativa', 'Camera Operation & Creative Direction'),
      mention: t('Rodaje en movimiento en interior de vehículo', 'In-motion shoot inside a moving vehicle'),
      categories: ['film', 'creative', 'production'],
      description: isEn
        ? 'Filming inside a <strong>moving car</strong> for <strong>Rakky Ripper</strong>’s music video <strong>"DURA"</strong>.'
        : 'Grabando en <strong>un coche en movimiento</strong> para <strong>Rakky Ripper</strong> en el videoclip <strong>"DURA"</strong>.',
      media: MEDIA_MAP.DURA,
      disciplines: isEn
        ? ['Camera Operation', 'Creative Direction']
        : ['Operación de cámara', 'Dirección Creativa'],
      link: 'https://www.youtube.com/watch?v=ifsAMA9N4Mg',
    },
    {
      id: 3,
      title: 'Locurote',
      year: 2023,
      format: t('Videoclip · Daniel Arias', 'Music video · Daniel Arias'),
      role: t('Operación de cámara, Sonido directo y Foto fija', 'Camera Op, Location Sound & Stills'),
      mention: null,
      categories: ['film', 'photo', 'production'],
      description: isEn
        ? '<strong>Music video</strong> for <strong>Daniel Arias</strong>.'
        : '<strong>Videoclip</strong> de <strong>Daniel Arias</strong>.',
      media: MEDIA_MAP.Locurote,
      disciplines: isEn
        ? ['Camera Operation', 'Sound Recording', 'Still Photography']
        : ['Operación de cámara', 'Grabación de sonido', 'Fotografía fija'],
      link: 'https://www.youtube.com/watch?v=LLGJI6fENJA',
    },
    {
      id: 4,
      title: 'Química-Averzzo + DeKé Magazine',
      year: 2023,
      format: t('Foto fija 35mm (película caducada)', '35mm still photography (expired film)'),
      role: t('Fotografía fija y Dirección Creativa', 'Still Photography & Creative Direction'),
      mention: t('Portada en DeKé Magazine', 'Cover feature in DeKé Magazine'),
      categories: ['photo', 'creative'],
      description: isEn
        ? [
            '<strong>Promotional still photography</strong> for <strong>Averzzo</strong>’s "Química" music video, shot on <strong>expired 35mm film</strong>.',
            '<strong>Cover feature</strong> of "<strong>DeKé Magazine</strong>".',
          ]
        : [
            '<strong>Foto fija promocional</strong> para el videoclip "Química" de <strong>Averzzo</strong> en formato <strong>35mm</strong> con <strong>película caducada</strong>.',
            '<strong>Portada</strong> de la revista "<strong>DeKé Magazine</strong>".',
          ],
      media: MEDIA_MAP['Química-Averzzo + DeKé Magazine'],
      disciplines: isEn
        ? ['Still Photography', 'Creative Direction']
        : ['Fotografía fija', 'Dirección Creativa'],
      link: 'https://www.youtube.com/watch?v=Wr7C414tpU8',
    },
    {
      id: 5,
      title: 'Nave Oliva',
      year: 2025,
      format: t('Documental fotográfico · Espacio creativo', 'Photo documentary · Creative space'),
      role: t('Fotografía fija y BTS', 'Still Photography & BTS'),
      mention: 'Lucero, Madrid',
      categories: ['photo', 'bts'],
      description: isEn
        ? 'Nave Oliva is a <strong>workshop and creative space</strong> in <strong>Lucero, Madrid</strong>. Conceived as an <strong>artists’ playground</strong> focused on design, <strong>art direction</strong>, and fabrication, it serves as a hub for the local creative community.'
        : 'Nave Oliva es un <strong>taller y espacio creativo</strong> en <strong>Lucero, Madrid</strong>. Se presenta como un <strong>"playground" para artistas</strong>, enfocado en el diseño, la <strong>dirección de arte</strong> y la fabricación, sirviendo como punto de encuentro y trabajo para la comunidad artística.',
      media: MEDIA_MAP['Nave Oliva'],
      disciplines: isEn
        ? ['Photography', 'Still Photography', 'BTS']
        : ['Fotografía', 'Fotografía fija', 'BTS'],
      link: 'https://www.instagram.com/naveoliva/?hl=en',
    },
    {
      id: 7,
      title: 'LA CORRIENTE (Making Of)',
      year: 2022,
      format: t('Making Of en Mini DV · Marta Sango & Rakky Ripper', 'Mini DV Making Of · Marta Sango & Rakky Ripper'),
      role: t('Grabación, Edición de vídeo y Fotos BTS', 'Filming, Video Editing & BTS Photos'),
      mention: t('Capturado en cinta Mini DV', 'Shot on Mini DV tape'),
      categories: ['film', 'bts', 'photo'],
      description: isEn
        ? '<strong>Filming and editing</strong> for the <strong>BTS</strong> of <strong>Marta Sango & Rakky Ripper</strong>’s music video on <strong>Mini DV</strong>, plus BTS still photography.'
        : '<strong>Grabación y edición</strong> para el <strong>BTS</strong> del videoclip de <strong>Marta Sango y Rakky Ripper</strong> en <strong>Mini DV</strong>. Fotos BTS.',
      media: MEDIA_MAP['LA CORRIENTE (Making Of)'],
      disciplines: isEn
        ? ['Video Editing', 'Filming', 'BTS', 'Post-Production', 'Still Photography']
        : ['Edición de vídeo', 'Grabación de vídeo', 'BTS', 'Postproducción', 'Fotografía fija'],
      link: 'https://www.youtube.com/watch?v=rbM2dwoCa6k',
    },
    {
      id: 9,
      title: 'Funked Up',
      year: 2022,
      format: t('Videoclip 35mm · Sandra Iris', '35mm music video · Sandra Iris'),
      role: t('Dirección artística, Foto fija y BTS', 'Art Direction, Still Photography & BTS'),
      mention: t('Fotografía fija en 35mm en 3 sets', '35mm on-set still photography across 3 sets'),
      categories: ['photo', 'creative', 'bts'],
      description: isEn
        ? 'Music video for <strong>Sandra Iris</strong>. On-set <strong>35mm still photography</strong> across <strong>three locations</strong>.'
        : 'Videoclip para <strong>Sandra Iris</strong>. <strong>Fotografía fija del set en 35mm</strong> en <strong>tres localizaciones/sets</strong>.',
      media: MEDIA_MAP['Funked Up'],
      disciplines: isEn
        ? ['Art Direction', 'Still Photography', 'BTS']
        : ['Dirección artística', 'Fotografía fija', 'BTS'],
      link: 'https://www.youtube.com/watch?v=jTVdulBDvhE',
    },
    {
      id: 10,
      title: 'Randall Boggs',
      year: 2022,
      format: t('Videoclip · Daniel Arias', 'Music video · Daniel Arias'),
      role: t('Fotografía fija y promocional', 'Still & Promotional Photography'),
      mention: null,
      categories: ['photo', 'film'],
      description: isEn
        ? '<strong>Still and promotional photography</strong> for the music video <strong>"Randall Boggs"</strong> by <strong>Daniel Arias</strong>.'
        : '<strong>Fotografía fija y promocional</strong> para el videoclip <strong>"Randall Boggs"</strong> de <strong>Daniel Arias</strong>.',
      media: MEDIA_MAP['Randall Boggs'],
      disciplines: isEn
        ? ['Photography', 'Still Photography']
        : ['Fotografía', 'Fotografía fija'],
      link: 'https://www.youtube.com/watch?v=vw2QzYA7Huk',
    },
  ];
}

export function getAboutSkills(lang) {
  return lang === 'en'
    ? [
        'Directing', 'Production', '35mm & Digital Photo', 'Still Photography',
        'Camera Operation', 'Location Sound', 'BTS / Making Of', 'Art Direction',
        'Creative Direction', 'Video Editing', 'Post-Production',
        'Content Creation', 'Social Media', 'Screenwriting',
      ]
    : [
        'Dirección', 'Producción', 'Fotografía 35mm & Digital', 'Foto fija',
        'Operación de cámara', 'Sonido directo', 'BTS / Making Of', 'Dirección de arte',
        'Dirección creativa', 'Edición de vídeo', 'Postproducción',
        'Creación de contenido', 'Social Media', 'Guion',
      ];
}
