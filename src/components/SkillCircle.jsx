import { useEffect, useRef, useState } from 'react';
import { Icon } from '@iconify/react';
import { motion, AnimatePresence } from 'framer-motion';
import gsap from 'gsap';

export default function SkillCircle({
  icon,
  percent = 75,
  size = 136,
  label = 'Habilidad',
  description = null
}) {
  const circleRef = useRef(null);
  const glowCircleRef = useRef(null);
  const tipDotRef = useRef(null);
  const containerRef = useRef(null);
  const counterTweenRef = useRef(null);
  const [triggered, setTriggered] = useState(false);
  const [isHovered, setIsHovered] = useState(false);
  const [displayPercent, setDisplayPercent] = useState(0);

  const strokeWidth = 8;
  const center = size / 2;
  const radius = (size - strokeWidth * 2.5) / 2;
  const circumference = 2 * Math.PI * radius;

  const animateProgress = (duration = 1.4) => {
    const targetOffset = circumference * (1 - percent / 100);

    if (circleRef.current) {
      gsap.killTweensOf(circleRef.current);
      gsap.fromTo(
        circleRef.current,
        { strokeDashoffset: circumference },
        {
          strokeDashoffset: targetOffset,
          duration,
          ease: 'expo.out',
        }
      );
    }

    if (glowCircleRef.current) {
      gsap.killTweensOf(glowCircleRef.current);
      gsap.fromTo(
        glowCircleRef.current,
        { strokeDashoffset: circumference, opacity: 0.15 },
        {
          strokeDashoffset: targetOffset,
          opacity: 0.55,
          duration,
          ease: 'expo.out',
        }
      );
    }

    if (counterTweenRef.current) {
      counterTweenRef.current.kill();
    }

    const counterObj = { val: 0 };
    counterTweenRef.current = gsap.to(counterObj, {
      val: percent,
      duration: duration * 0.92,
      ease: 'expo.out',
      onUpdate: () => {
        const currentVal = counterObj.val;
        setDisplayPercent(Math.round(currentVal));

        if (tipDotRef.current) {
          // Angle in radians (-90 deg start at top)
          const angle = (currentVal / 100) * 2 * Math.PI - Math.PI / 2;
          const dotX = center + radius * Math.cos(angle);
          const dotY = center + radius * Math.sin(angle);
          tipDotRef.current.setAttribute('cx', dotX);
          tipDotRef.current.setAttribute('cy', dotY);
        }
      }
    });
  };

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !triggered) {
          setTriggered(true);
        }
      },
      { threshold: 0.3 }
    );

    observer.observe(container);

    return () => {
      observer.disconnect();
    };
  }, [triggered]);

  useEffect(() => {
    if (triggered) {
      animateProgress(1.45);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [triggered, circumference, percent]);

  const handleMouseEnter = () => {
    setIsHovered(true);
    if (triggered) {
      animateProgress(0.95);
    }
  };

  const handleMouseLeave = () => {
    setIsHovered(false);
  };

  return (
    <div
      ref={containerRef}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
      onFocus={handleMouseEnter}
      onBlur={handleMouseLeave}
      onClick={() => setIsHovered((prev) => !prev)}
      tabIndex={0}
      role="button"
      aria-label={`${label} - ${percent}%`}
      className="group relative flex flex-col items-center m-3 sm:m-4 cursor-pointer select-none focus-visible:outline-none"
    >
      {/* Tooltip explicativo al hacer hover / focus / click */}
      <AnimatePresence>
        {isHovered && description && (
          <motion.div
            initial={{ opacity: 0, y: 10, scale: 0.92 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 8, scale: 0.94 }}
            transition={{ type: 'spring', stiffness: 340, damping: 22 }}
            className="absolute bottom-full mb-3.5 z-50 w-64 sm:w-72 p-4 rounded-2xl border-2 border-primary bg-background/95 dark:bg-neutral-900/95 backdrop-blur-md text-text shadow-2xl pointer-events-none"
          >
            <div className="flex items-center justify-between gap-2 mb-2 pb-1.5 border-b border-text/15 dark:border-white/15">
              <span className="font-heading text-xs uppercase tracking-wider text-text">
                {label}
              </span>
              <span className="inline-flex items-center justify-center px-2.5 py-0.5 rounded-full bg-primary text-black-500 font-heading text-xs leading-none">
                {percent}%
              </span>
            </div>
            <p className="text-xs sm:text-[13px] font-body leading-relaxed text-text/90 dark:text-text/90 text-left [&_strong]:font-bold [&_strong]:text-text dark:[&_strong]:text-primary">
              {description}
            </p>
            {/* Flecha inferior del tooltip */}
            <div className="w-3 h-3 rotate-45 border-r-2 border-b-2 border-primary bg-background dark:bg-neutral-900 absolute -bottom-[7px] left-1/2 -translate-x-1/2" />
          </motion.div>
        )}
      </AnimatePresence>

      {/* Contenedor circular animado y adaptativo a modo claro/oscuro */}
      <motion.div
        animate={{
          scale: isHovered ? 1.07 : 1,
          y: isHovered ? -4 : 0
        }}
        transition={{ type: 'spring', stiffness: 300, damping: 18 }}
        className="relative flex items-center justify-center rounded-full transition-shadow duration-300 group-hover:shadow-[0_0_28px_rgba(255,204,0,0.3)] dark:group-hover:shadow-[0_0_30px_rgba(254,214,54,0.35)]"
        style={{ width: size, height: size }}
      >
        {/* Fondo interior adaptativo claro/oscuro */}
        <div
          className="absolute rounded-full bg-secondary/45 dark:bg-white/[0.04] border border-text/10 dark:border-white/10 group-hover:bg-primary/15 dark:group-hover:bg-primary/15 group-hover:border-primary/60 transition-colors duration-300"
          style={{
            width: size - strokeWidth * 3,
            height: size - strokeWidth * 3
          }}
        />

        <svg
          width={size}
          height={size}
          className="overflow-visible"
        >
          {/* Anillo exterior decorativo tipo lente que gira en hover */}
          <circle
            cx={center}
            cy={center}
            r={radius + 6}
            stroke="currentColor"
            strokeWidth={1.25}
            strokeDasharray="4 6"
            fill="none"
            className="text-text/20 dark:text-white/20 origin-center transition-transform duration-700 ease-out group-hover:rotate-45 group-hover:text-primary"
          />

          {/* Pista base adaptativa a modo claro y oscuro */}
          <circle
            cx={center}
            cy={center}
            r={radius}
            stroke="currentColor"
            strokeWidth={strokeWidth}
            fill="none"
            className="text-text/12 dark:text-white/15 transition-colors duration-300"
          />

          {/* Halo suave detrás del arco de progreso */}
          <circle
            ref={glowCircleRef}
            cx={center}
            cy={center}
            r={radius}
            stroke="var(--primary-color)"
            strokeWidth={strokeWidth + 4}
            fill="none"
            strokeDasharray={circumference}
            strokeDashoffset={circumference}
            strokeLinecap="round"
            transform={`rotate(-90 ${center} ${center})`}
            className="blur-[4px] pointer-events-none"
          />

          {/* Arco principal de progreso */}
          <circle
            ref={circleRef}
            cx={center}
            cy={center}
            r={radius}
            stroke="var(--primary-color)"
            strokeWidth={strokeWidth}
            fill="none"
            strokeDasharray={circumference}
            strokeDashoffset={circumference}
            strokeLinecap="round"
            transform={`rotate(-90 ${center} ${center})`}
          />

          {/* Punto luminoso guía en la punta del arco al completarse */}
          <circle
            ref={tipDotRef}
            cx={center}
            cy={center - radius}
            r={strokeWidth * 0.62}
            fill="var(--text-color)"
            stroke="var(--primary-color)"
            strokeWidth={2.5}
            className="transition-transform duration-300"
          />
        </svg>

        {/* Icono 100% centrado geométricamente en el círculo */}
        <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
          <motion.div
            animate={{
              scale: isHovered ? 1.15 : 1,
              rotate: isHovered ? -6 : 0
            }}
            transition={{ type: 'spring', stiffness: 320, damping: 16 }}
            className="flex items-center justify-center text-text transition-colors duration-300"
          >
            <Icon
              icon={icon}
              width={Math.round(size * 0.36)}
              height={Math.round(size * 0.36)}
              className="block"
            />
          </motion.div>
        </div>

        {/* Badge de porcentaje anclado en el borde inferior para no descentrar el icono */}
        <div className="absolute -bottom-1.5 left-1/2 -translate-x-1/2 px-2.5 py-0.5 rounded-full bg-background dark:bg-neutral-900 border-2 border-primary shadow-sm pointer-events-none flex items-center justify-center">
          <span className="text-[11px] font-heading tracking-wide text-text leading-none">
            {displayPercent}%
          </span>
        </div>
      </motion.div>

      <span className="mt-3.5 text-sm text-text text-center font-bodySemiBold group-hover:text-primary transition-colors duration-300 max-w-[165px]">
        {label}
      </span>
    </div>
  );
}
