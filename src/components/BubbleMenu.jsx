import { useState, useRef, useEffect } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { gsap } from 'gsap';
import '../index.css';

const DEFAULT_ITEMS = [
  {
    label: 'inicio',
    href: '/',
    ariaLabel: 'Inicio',
    rotation: -6,
    hoverStyles: { bgColor: '#FFCC00', textColor: '#040316' }
  },
  {
    label: 'sobre mí',
    href: '/about',
    ariaLabel: 'Sobre mí',
    rotation: 6,
    hoverStyles: { bgColor: '#130bf4', textColor: '#fbfbfe' }
  },
  {
    label: 'proyectos',
    href: '/projects',
    ariaLabel: 'Proyectos',
    rotation: 5,
    hoverStyles: { bgColor: '#FF3366', textColor: '#fbfbfe' }
  },
  {
    label: 'contacto',
    href: '#contacto',
    ariaLabel: 'Contacto',
    rotation: -6,
    hoverStyles: { bgColor: '#00D68F', textColor: '#040316' }
  }
];

export default function BubbleMenu({
  logo,
  onMenuClick,
  className,
  style,
  menuAriaLabel = 'Alternar menú de navegación',
  menuBg = 'var(--bg-color)',
  menuContentColor = 'var(--text-color)',
  useFixedPosition = true,
  items,
  animationEase = 'back.out(1.5)',
  animationDuration = 0.4,
  staggerDelay = 0.1,
  mobileFooter
}) {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [showOverlay, setShowOverlay] = useState(false);

  const overlayRef = useRef(null);
  const bubblesRef = useRef([]);
  const labelRefs = useRef([]);

  const navigate = useNavigate();
  const location = useLocation();

  const menuItems = items?.length ? items : DEFAULT_ITEMS;
  const containerClassName = ['bubble-menu', useFixedPosition ? 'fixed' : 'absolute', className]
    .filter(Boolean)
    .join(' ');

  const handleToggle = () => {
    const nextState = !isMenuOpen;
    if (nextState) setShowOverlay(true);
    setIsMenuOpen(nextState);
    onMenuClick?.(nextState);
  };

  const closeMenu = () => {
    if (!isMenuOpen) return;
    setIsMenuOpen(false);
    onMenuClick?.(false);
  };

  // Close menu on route change
  useEffect(() => {
    if (isMenuOpen) {
      setIsMenuOpen(false);
      onMenuClick?.(false);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [location.pathname]);

  useEffect(() => {
    const overlay = overlayRef.current;
    const bubbles = bubblesRef.current.filter(Boolean);
    const labels = labelRefs.current.filter(Boolean);

    if (!overlay || !bubbles.length) return;

    if (isMenuOpen) {
      const isDesktop = window.innerWidth >= 900;
      gsap.set(overlay, { display: 'flex' });
      gsap.killTweensOf([...bubbles, ...labels]);
      bubbles.forEach((bubble, i) => {
        const item = menuItems[i];
        const rotation = isDesktop ? (item?.rotation ?? 0) : 0;
        gsap.set(bubble, { scale: 0, rotation, transformOrigin: '50% 50%' });
      });
      gsap.set(labels, { y: 24, autoAlpha: 0 });

      bubbles.forEach((bubble, i) => {
        const delay = i * staggerDelay + gsap.utils.random(-0.04, 0.04);
        const tl = gsap.timeline({ delay });

        tl.to(bubble, {
          scale: 1,
          duration: animationDuration,
          ease: animationEase
        });
        if (labels[i]) {
          tl.to(
            labels[i],
            {
              y: 0,
              autoAlpha: 1,
              duration: animationDuration,
              ease: 'power3.out'
            },
            `-=${animationDuration * 0.9}`
          );
        }
      });
    } else if (showOverlay) {
      gsap.killTweensOf([...bubbles, ...labels]);
      gsap.to(labels, {
        y: 24,
        autoAlpha: 0,
        duration: 0.2,
        ease: 'power3.in'
      });
      gsap.to(bubbles, {
        scale: 0,
        duration: 0.2,
        ease: 'power3.in',
        onComplete: () => {
          gsap.set(overlay, { display: 'none' });
          setShowOverlay(false);
        }
      });
    }
  }, [isMenuOpen, showOverlay, animationEase, animationDuration, staggerDelay, menuItems]);

  useEffect(() => {
    const handleResize = () => {
      if (isMenuOpen) {
        const bubbles = bubblesRef.current.filter(Boolean);
        const isDesktop = window.innerWidth >= 900;

        bubbles.forEach((bubble, i) => {
          const item = menuItems[i];
          if (bubble && item) {
            const rotation = isDesktop ? (item.rotation ?? 0) : 0;
            gsap.set(bubble, { rotation });
          }
        });
      }
    };

    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, [isMenuOpen, menuItems]);

  const handleItemClick = (e, item) => {
    e.preventDefault();
    closeMenu();

    if (item.href.startsWith('#')) {
      const targetId = item.href.slice(1);
      setTimeout(() => {
        const el = document.getElementById(targetId);
        if (el) {
          el.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
      }, 220);
    } else if (item.href.includes('#')) {
      const [path, hashId] = item.href.split('#');
      if (location.pathname === (path || '/')) {
        setTimeout(() => {
          const el = document.getElementById(hashId);
          if (el) {
            el.scrollIntoView({ behavior: 'smooth', block: 'start' });
          }
        }, 220);
      } else {
        navigate(item.href);
      }
    } else {
      navigate(item.href);
    }
  };

  const isHome = location.pathname === '/';

  return (
    <>
      <nav className={containerClassName} style={style} aria-label="Navegación principal">
        {isHome ? (
          <span
            className="bubble logo-bubble is-home"
            aria-current="page"
            aria-label="Inicio - ChariLi"
            style={{ background: menuBg, color: menuContentColor }}
          >
            <span className="logo-content">
              {typeof logo === 'string' ? (
                <img loading="lazy" decoding="async" src={logo} alt="Logo" className="bubble-logo" />
              ) : (
                logo
              )}
            </span>
          </span>
        ) : (
          <Link
            to="/"
            onClick={closeMenu}
            className="bubble logo-bubble"
            aria-label="Ir al inicio - ChariLi"
            style={{ background: menuBg, color: menuContentColor }}
          >
            <span className="logo-content">
              {typeof logo === 'string' ? (
                <img loading="lazy" decoding="async" src={logo} alt="Logo" className="bubble-logo" />
              ) : (
                logo
              )}
            </span>
          </Link>
        )}

        <button
          type="button"
          className={`bubble toggle-bubble menu-btn ${isMenuOpen ? 'open' : ''}`}
          onClick={handleToggle}
          aria-label={menuAriaLabel}
          aria-expanded={isMenuOpen}
          style={{ background: menuBg }}
        >
          <span className="menu-line" style={{ background: menuContentColor }} />
          <span className="menu-line short" style={{ background: menuContentColor }} />
        </button>
      </nav>

      {showOverlay && (
        <div
          ref={overlayRef}
          onClick={closeMenu}
          className={`bubble-menu-items ${useFixedPosition ? 'fixed' : 'absolute'}`}
          aria-hidden={!isMenuOpen}
        >
          <ul
            className="pill-list"
            role="menu"
            aria-label="Enlaces del menú"
            onClick={e => e.stopPropagation()}
          >
            {menuItems.map((item, idx) => (
              <li
                key={idx}
                role="none"
                className="pill-col"
                ref={el => {
                  if (el) bubblesRef.current[idx] = el;
                }}
              >
                <a
                  role="menuitem"
                  href={item.href}
                  onClick={e => handleItemClick(e, item)}
                  aria-label={item.ariaLabel || item.label}
                  className="pill-link"
                  style={{
                    '--pill-bg': item.bgColor || menuBg,
                    '--pill-color': item.textColor || menuContentColor,
                    '--hover-bg': item.hoverStyles?.bgColor || item.bgColor || 'var(--primary-color)',
                    '--hover-color': item.hoverStyles?.textColor || item.textColor || '#040316'
                  }}
                >
                  <span
                    className="pill-label"
                    ref={el => {
                      if (el) labelRefs.current[idx] = el;
                    }}
                  >
                    {item.label}
                  </span>
                </a>
              </li>
            ))}
          </ul>

          {mobileFooter && (
            <div
              className="md:hidden mt-6 pointer-events-auto"
              onClick={e => e.stopPropagation()}
            >
              {mobileFooter}
            </div>
          )}
        </div>
      )}
    </>
  );
}
