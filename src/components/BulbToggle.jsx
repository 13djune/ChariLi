import { useEffect, useRef, useState, useCallback } from 'react';
import { gsap } from 'gsap';
import { Draggable } from 'gsap/Draggable';
import { MorphSVGPlugin } from 'gsap/MorphSVGPlugin';
import { useLanguage } from '../context/LanguageContext';

if (typeof window !== 'undefined') {
  gsap.registerPlugin(Draggable, MorphSVGPlugin);
}

export default function BulbThemeToggle({ inline = false }) {
  const { t } = useLanguage();
  const [isOn, setIsOn] = useState(() => {
    if (typeof window !== 'undefined') {
      return localStorage.getItem('theme') === 'dark';
    }
    return false;
  });

  const svgRef = useRef(null);
  const proxyRef = useRef(null);
  const cordsRef = useRef([]);
  const dummyCordRef = useRef(null);
  const hitSpotRef = useRef(null);
  const dummyLineRef = useRef(null);
  const audioClick = useRef(null);
  const pendulumRef = useRef(null);
  const pendulumTlRef = useRef(null);
  const cordTimelineRef = useRef(null);

  useEffect(() => {
    const root = document.documentElement;
    root.classList.toggle('dark', isOn);
    root.style.setProperty('--on', isOn ? '0' : '1');
    localStorage.setItem('theme', isOn ? 'dark' : 'light');
  }, [isOn]);

  // Smooth damped pendulum physics (transform-origin: top center)
  const triggerPendulum = useCallback((intensity = 1) => {
    const node = pendulumRef.current;
    if (!node) return;
    if (window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      return;
    }

    if (pendulumTlRef.current) {
      pendulumTlRef.current.kill();
    }

    const amp = 6.5 * intensity;
    const tl = gsap.timeline();
    tl.to(node, { rotation: amp, duration: 0.22, ease: 'sine.out', transformOrigin: 'top center' })
      .to(node, { rotation: -amp * 0.72, duration: 0.28, ease: 'sine.inOut' })
      .to(node, { rotation: amp * 0.45, duration: 0.26, ease: 'sine.inOut' })
      .to(node, { rotation: -amp * 0.22, duration: 0.24, ease: 'sine.inOut' })
      .to(node, { rotation: amp * 0.08, duration: 0.2, ease: 'sine.inOut' })
      .to(node, { rotation: 0, duration: 0.22, ease: 'sine.out' });

    pendulumTlRef.current = tl;
  }, []);

  const toggleThemeWithEffects = useCallback(() => {
    setIsOn((prev) => {
      const nextState = !prev;
      gsap.set(document.documentElement, { '--on': nextState ? 0 : 1 });
      return nextState;
    });
    if (!audioClick.current) {
      audioClick.current = new Audio('https://assets.codepen.io/605876/click.mp3');
    }
    audioClick.current.play().catch(() => {});
    triggerPendulum(1.35);
  }, [triggerPendulum]);

  useEffect(() => {
    if (typeof window === 'undefined') return;

    const cords = cordsRef.current;
    const dummy = dummyCordRef.current;
    const hit = hitSpotRef.current;
    const dummyLine = dummyLineRef.current;
    const proxy = proxyRef.current;
    if (!dummyLine || !hit || !proxy) return;

    const ENDX = dummyLine.getAttribute('x2');
    const ENDY = dummyLine.getAttribute('y2');

    const reset = () => {
      gsap.set(proxy, { x: ENDX, y: ENDY });
    };

    reset();

    const tl = gsap.timeline({
      paused: true,
      onStart: () => {
        toggleThemeWithEffects();
        gsap.set([dummy, hit], { display: 'none' });
        gsap.set(cords[0], { display: 'block' });
      },
      onComplete: () => {
        gsap.set([dummy, hit], { display: 'block' });
        gsap.set(cords[0], { display: 'none' });
        reset();
      },
    });

    for (let i = 1; i < cords.length; i++) {
      tl.add(
        gsap.to(cords[0], {
          morphSVG: cords[i],
          duration: 0.09,
          repeat: 1,
          yoyo: true,
        })
      );
    }

    cordTimelineRef.current = tl;

    let startX = 0;
    let startY = 0;

    const draggableInstances = Draggable.create(proxy, {
      trigger: hit,
      type: 'x,y',
      onPress(e) {
        startX = e.x;
        startY = e.y;
        svgRef.current?.blur();
      },
      onDrag() {
        gsap.set(dummyLine, {
          attr: { x2: this.x, y2: this.y },
        });
      },
      onRelease(e) {
        svgRef.current?.blur();
        const dist = Math.hypot(e.x - startX, e.y - startY);
        gsap.to(dummyLine, {
          attr: { x2: ENDX, y2: ENDY },
          duration: 0.1,
          onComplete: () => {
            if (dist > 35 || dist < 10) {
              tl.restart();
            } else {
              reset();
            }
          },
        });
      },
    });

    return () => {
      tl.kill();
      draggableInstances.forEach((inst) => inst.kill());
    };
  }, [toggleThemeWithEffects]);

  const handleBulbClick = (e) => {
    e.stopPropagation();
    // Clear focus ring after mouse/touch click while keeping keyboard focus intact
    if (e.detail !== 0) {
      svgRef.current?.blur();
    }
    if (cordTimelineRef.current) {
      cordTimelineRef.current.restart();
    } else {
      toggleThemeWithEffects();
    }
  };

  const handleKeyDown = (e) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      handleBulbClick(e);
    }
  };

  const wrapperClass = inline
    ? 'bulb-toggle relative w-14 lg:w-16 h-12 z-[101] flex justify-center items-start overflow-visible shrink-0'
    : 'bulb-toggle fixed top-3 md:top-4 lg:top-5 right-[6rem] lg:right-[6.75rem] xl:right-[7.5rem] w-20 md:w-24 lg:w-28 xl:w-32 z-[101] pointer-events-none flex justify-center';

  const svgClass = inline
    ? 'toggle-scene pointer-events-auto w-14 lg:w-16 !h-auto drop-shadow-md cursor-pointer outline-none focus:outline-none focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#111111] dark:focus-visible:outline-[#FFE600] rounded-lg select-none'
    : 'toggle-scene pointer-events-auto w-20 md:w-24 lg:w-28 xl:w-32 h-auto drop-shadow-md transition-[width,top] duration-300 cursor-pointer outline-none focus:outline-none focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#111111] dark:focus-visible:outline-[#FFE600] rounded-lg select-none';

  return (
    <div className={wrapperClass}>
      <div
        ref={pendulumRef}
        onMouseEnter={() => triggerPendulum(0.95)}
        className={`origin-top will-change-transform ${inline ? '-mt-1' : ''}`}
        style={{ transformOrigin: 'top center' }}
      >
        <svg
          ref={svgRef}
          role="button"
          tabIndex={0}
          onMouseDown={(e) => e.preventDefault()}
          onKeyDown={handleKeyDown}
          aria-label={isOn ? t('Cambiar a modo día', 'Switch to day mode') : t('Cambiar a modo noche', 'Switch to night mode')}
          aria-pressed={isOn}
          title={
            isOn
              ? t('Modo día (pulsa o tira de la cuerda)', 'Day mode (click or pull the cord)')
              : t('Modo noche (pulsa o tira de la cuerda)', 'Night mode (click or pull the cord)')
          }
          className={svgClass}
          xmlns="http://www.w3.org/2000/svg"
          viewBox="0 0 197.451 481.081"
          preserveAspectRatio="xMidYMin meet"
        >
          <defs>
            {['a', 'b', 'c', 'd', 'e'].map((id) => (
              <marker key={id} id={id} orient="auto" overflow="visible" refX="0" refY="0">
                <path className="toggle-scene__cord-end" fillRule="evenodd" strokeWidth=".2666" d="M.98 0a1 1 0 11-2 0 1 1 0 012 0z" />
              </marker>
            ))}
            <clipPath id="g" clipPathUnits="userSpaceOnUse">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="4.677" d="M-774.546 827.629s12.917-13.473 29.203-13.412c16.53.062 29.203 13.412 29.203 13.412v53.6s-8.825 16-29.203 16c-21.674 0-29.203-16-29.203-16z" />
            </clipPath>
          </defs>
          <g className="toggle-scene__cords">
            {[...Array(5)].map((_, i) => (
              <path
                key={i}
                ref={(el) => (cordsRef.current[i] = el)}
                className="toggle-scene__cord"
                fill="none"
                strokeLinecap="square"
                strokeWidth="6"
                d={getCordPath(i)}
                transform="translate(-24.503 256.106)"
                markerEnd="url(#a)"
              />
            ))}
            <g className="toggle-scene__dummy-cord" ref={dummyCordRef}>
              <line ref={dummyLineRef} x1="98.7255" x2="98.7255" y1="240.5405" y2="380.5405" markerEnd="url(#a)" />
            </g>
            <circle ref={hitSpotRef} className="toggle-scene__hit-spot" cx="98.7255" cy="380.5405" r="65" fill="transparent" />
          </g>
          <g
            className="toggle-scene__bulb bulb cursor-pointer"
            transform="translate(844.069 -645.213)"
            onClick={handleBulbClick}
          >
            <path className="bulb__cap" strokeLinecap="round" strokeLinejoin="round" strokeWidth="4.677" d="M-774.546 827.629s12.917-13.473 29.203-13.412c16.53.062 29.203 13.412 29.203 13.412v53.6s-8.825 16-29.203 16c-21.674 0-29.203-16-29.203-16z" />
            <path className="bulb__cap-shine" d="M-778.379 802.873h25.512v118.409h-25.512z" clipPath="url(#g)" transform="matrix(.52452 0 0 .90177 -368.282 82.976)" />
            <path className="bulb__cap" strokeLinecap="round" strokeLinejoin="round" strokeWidth="4" d="M-774.546 827.629s12.917-13.473 29.203-13.412c16.53.062 29.203 13.412 29.203 13.412v0s-8.439 10.115-28.817 10.115c-21.673 0-29.59-10.115-29.59-10.115z" />
            <path className="bulb__cap-outline" fill="none" strokeLinecap="round" strokeLinejoin="round" strokeWidth="4.677" d="M-774.546 827.629s12.917-13.473 29.203-13.412c16.53.062 29.203 13.412 29.203 13.412v53.6s-8.825 16-29.203 16c-21.674 0-29.203-16-29.203-16z" />
            <g className="bulb__filament" fill="none" strokeLinecap="round" strokeWidth="5">
              <path d="M-752.914 823.875l-8.858-33.06" />
              <path d="M-737.772 823.875l8.858-33.06" />
            </g>
            <path className="bulb__bulb" strokeLinecap="round" strokeWidth="5" d="M-783.192 803.855c5.251 8.815 5.295 21.32 13.272 27.774 12.299 8.045 36.46 8.115 49.127 0 7.976-6.454 8.022-18.96 13.273-27.774 3.992-6.7 14.408-19.811 14.408-19.811 8.276-11.539 12.769-24.594 12.769-38.699 0-35.898-29.102-65-65-65-35.899 0-65 29.102-65 65 0 13.667 4.217 26.348 12.405 38.2 0 0 10.754 13.61 14.746 20.31z" />
            <circle className="bulb__flash" cx="-745.343" cy="743.939" r="83.725" fill="none" strokeDasharray="10,30" strokeLinecap="round" strokeLinejoin="round" strokeWidth="10" />
            <path className="bulb__shine" fill="none" strokeLinecap="round" strokeLinejoin="round" strokeWidth="12" d="M-789.19 757.501a45.897 45.897 0 013.915-36.189 45.897 45.897 0 0129.031-21.957" />
          </g>
        </svg>
      </div>
      <div ref={proxyRef} style={{ display: 'none' }} />
    </div>
  );
}

function getCordPath(index) {
  const paths = [
    'M123.228-28.56v150.493',
    'M123.228-28.59s28 8.131 28 19.506-18.667 13.005-28 19.507c-9.333 6.502-28 8.131-28 19.506s28 19.507 28 19.507',
    'M123.228-28.575s-20 16.871-20 28.468c0 11.597 13.333 18.978 20 28.468 6.667 9.489 20 16.87 20 28.467 0 11.597-20 28.468-20 28.468',
    'M123.228-28.569s16 20.623 16 32.782c0 12.16-10.667 21.855-16 32.782-5.333 10.928-16 20.623-16 32.782 0 12.16 16 32.782 16 32.782',
    'M123.228-28.563s-10 24.647-10 37.623c0 12.977 6.667 25.082 10 37.623 3.333 12.541 10 24.647 10 37.623 0 12.977-10 37.623-10 37.623',
  ];
  return paths[index] || paths[0];
}
