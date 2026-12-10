import { useMemo } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import BulbToggle from './BulbToggle';
import Switch from './Switch';
import BubbleMenu from './BubbleMenu';
import { useLanguage } from '../context/LanguageContext';

export default function Header() {
  const location = useLocation();
  const navigate = useNavigate();
  const { lang, toggleLang, t } = useLanguage();

  const desktopNavItems = useMemo(
    () => [
      { label: t('Proyectos', 'Projects'), href: '/projects', ariaLabel: t('Ver proyectos', 'View projects') },
      { label: t('Sobre mí', 'About'), href: '/about', ariaLabel: t('Sobre mí', 'About me') },
      { label: t('Álbum', 'Album'), href: '/#mi-album', ariaLabel: t('Ir a Mi álbum', 'Go to My album') },
      { label: t('Contacto', 'Contact'), href: '#contacto', ariaLabel: t('Ir a contacto', 'Go to contact') },
    ],
    [t]
  );

  // All mobile menu hover states strictly verified >= 7:1 WCAG AAA contrast
  const mobileMenuItems = useMemo(
    () => [
      {
        label: t('inicio', 'home'),
        href: '/',
        ariaLabel: t('Ir al inicio', 'Go to home'),
        rotation: -6,
        hoverStyles: { bgColor: '#FFE600', textColor: '#000000' },
      },
      {
        label: t('proyectos', 'projects'),
        href: '/projects',
        ariaLabel: t('Proyectos', 'Projects'),
        rotation: 5,
        hoverStyles: { bgColor: '#111111', textColor: '#FFFFFF' },
      },
      {
        label: t('sobre mí', 'about'),
        href: '/about',
        ariaLabel: t('Sobre mí', 'About me'),
        rotation: 6,
        hoverStyles: { bgColor: '#0D06B8', textColor: '#FFFFFF' },
      },
      {
        label: t('álbum', 'album'),
        href: '/#mi-album',
        ariaLabel: t('Mi álbum', 'My album'),
        rotation: -4,
        hoverStyles: { bgColor: '#FFE600', textColor: '#000000' },
      },
      {
        label: t('contacto', 'contact'),
        href: '#contacto',
        ariaLabel: t('Contacto', 'Contact'),
        rotation: -6,
        hoverStyles: { bgColor: '#00D68F', textColor: '#000000' },
      },
    ],
    [t]
  );

  const handleDesktopNavClick = (e, href) => {
    if (href === '#contacto') {
      e.preventDefault();
      const el = document.getElementById('contacto');
      if (el) {
        el.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
      return;
    }

    if (href === '/#mi-album') {
      e.preventDefault();
      if (location.pathname === '/') {
        const el = document.getElementById('mi-album');
        if (el) {
          el.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
      } else {
        navigate('/#mi-album');
      }
    }
  };

  const isHome = location.pathname === '/';

  const langToggleAria =
    lang === 'es' ? 'Switch website language to English' : 'Cambiar idioma de la web a español';

  return (
    <>
      {/* Desktop Top Navigation Bar (min-width: 768px) */}
      <header className="hidden md:flex fixed top-0 inset-x-0 z-[100] h-16 px-8 lg:px-12 items-center justify-between gap-6 bg-[#fbfbfe]/95 dark:bg-[#010104]/95 backdrop-blur-md border-b border-[#111111]/25 dark:border-[#E5E5E5]/25 transition-colors duration-300">
        {/* Zone 1: Brand Wordmark */}
        {isHome ? (
          <a
            href="#top"
            onClick={(e) => {
              e.preventDefault();
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            aria-current="page"
            className="font-heading font-bold text-xl lg:text-2xl tracking-tight text-[#111111] hover:text-primary dark:text-[#FFFFFF] dark:hover:text-[#FFE600] transition-colors duration-200 whitespace-nowrap shrink-0 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#111111] dark:focus-visible:outline-[#FFE600] rounded-sm"
          >
            ChariLi
          </a>
        ) : (
          <Link
            to="/"
            className="font-heading font-bold text-xl lg:text-2xl tracking-tight text-[#111111] hover:text-primary dark:text-[#FFFFFF] dark:hover:text-[#FFE600] transition-colors duration-200 whitespace-nowrap shrink-0 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#111111] dark:focus-visible:outline-[#FFE600] rounded-sm"
          >
            ChariLi
          </Link>
        )}

        {/* Zone 2: Clean Single-Line Text Nav Links */}
        <nav aria-label={t('Navegación principal', 'Main navigation')} className="flex items-center gap-6 lg:gap-8">
          {desktopNavItems.map((item) => {
            const isActive =
              (item.href === '/projects' && location.pathname === '/projects') ||
              (item.href === '/about' && location.pathname === '/about') ||
              (item.href === '/#mi-album' && location.pathname === '/' && location.hash === '#mi-album');

            const linkClasses = `relative px-2.5 py-1.5 rounded-md text-sm lg:text-[15px] font-heading tracking-wide whitespace-nowrap shrink-0 transition-colors duration-200 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#111111] dark:focus-visible:outline-[#FFE600] ${
              isActive
                ? 'bg-[#111111] text-[#FFFFFF] dark:bg-[#FFE600] dark:text-[#000000]'
                : 'text-[#111111] dark:text-[#FFFFFF] hover:bg-[#111111] hover:text-[#FFFFFF] dark:hover:bg-[#FFE600] dark:hover:text-[#000000]'
            }`;

            if (item.href.startsWith('#') || item.href.includes('#')) {
              return (
                <a
                  key={item.href}
                  href={item.href}
                  onClick={(e) => handleDesktopNavClick(e, item.href)}
                  aria-label={item.ariaLabel}
                  className={linkClasses}
                >
                  {item.label}
                </a>
              );
            }

            return (
              <Link
                key={item.href}
                to={item.href}
                aria-label={item.ariaLabel}
                aria-current={isActive ? 'page' : undefined}
                className={linkClasses}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        {/* Zone 3: Language Switcher (ES/EN) + Interactive Hanging Bulb Theme Toggle */}
        <div className="flex items-center justify-end gap-3 shrink-0">
          <button
            type="button"
            onClick={toggleLang}
            aria-label={langToggleAria}
            title={langToggleAria}
            className="archival-mono inline-flex items-center gap-1 px-2.5 py-1.5 rounded-md border border-[#111111] dark:border-[#E5E5E5] bg-background text-xs font-bold tracking-wider text-[#111111] dark:text-[#FFFFFF] hover:bg-primary hover:text-[#000000] hover:border-[#111111] dark:hover:bg-[#FFE600] dark:hover:text-[#000000] dark:hover:border-[#FFE600] transition-colors duration-200 cursor-pointer shrink-0 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#111111] dark:focus-visible:outline-[#FFE600]"
          >
            <span className={lang === 'es' ? 'opacity-100 underline decoration-2 underline-offset-2' : 'opacity-50'}>
              ES
            </span>
            <span aria-hidden="true" className="opacity-45">/</span>
            <span className={lang === 'en' ? 'opacity-100 underline decoration-2 underline-offset-2' : 'opacity-50'}>
              EN
            </span>
          </button>

          <BulbToggle inline={true} />
        </div>
      </header>

      {/* Mobile Hamburger Menu (< 768px exclusivamente) */}
      <div className="md:hidden">
        <BubbleMenu
          logo={
            <span className="font-heading font-bold text-xl tracking-tight whitespace-nowrap">
              ChariLi
            </span>
          }
          items={mobileMenuItems}
          menuAriaLabel={t('Alternar menú de navegación', 'Toggle navigation menu')}
          menuBg="var(--bg-color)"
          menuContentColor="var(--text-color)"
          useFixedPosition={true}
          animationEase="back.out(1.5)"
          animationDuration={0.35}
          staggerDelay={0.08}
          mobileFooter={
            <div className="flex items-center justify-center gap-4">
              <button
                type="button"
                onClick={toggleLang}
                aria-label={langToggleAria}
                className="archival-mono inline-flex items-center gap-1.5 px-4 py-2.5 rounded-full border-2 border-[#111111] dark:border-[#FFE600] bg-background text-sm font-bold tracking-wider text-[#111111] dark:text-[#FFFFFF] hover:bg-primary hover:text-[#000000] shadow-lg cursor-pointer"
              >
                <span className={lang === 'es' ? 'opacity-100 underline decoration-2 underline-offset-2' : 'opacity-50'}>
                  ES
                </span>
                <span aria-hidden="true" className="opacity-45">/</span>
                <span className={lang === 'en' ? 'opacity-100 underline decoration-2 underline-offset-2' : 'opacity-50'}>
                  EN
                </span>
              </button>
              <div className="scale-[55%] border-2 border-text bg-background rounded-xl p-2 shadow-lg">
                <Switch />
              </div>
            </div>
          }
        />
      </div>
    </>
  );
}
