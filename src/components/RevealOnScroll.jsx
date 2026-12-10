import React, { useEffect, useRef, useState } from 'react';

export default function RevealOnScroll({
  children,
  className = '',
  delay = 0,
  duration = 650,
  distance = 32,
  direction = 'up',
  threshold = 0.15,
  rootMargin = '0px 0px -40px 0px',
  once = true,
  as: Component = 'div',
  style = {},
  ...rest
}) {
  const ref = useRef(null);
  const [isVisible, setIsVisible] = useState(false);
  const [hasSettled, setHasSettled] = useState(false);

  useEffect(() => {
    const node = ref.current;
    if (!node) return;

    if (typeof IntersectionObserver === 'undefined') {
      setIsVisible(true);
      setHasSettled(true);
      return;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          if (once) observer.unobserve(node);
        } else if (!once) {
          setIsVisible(false);
          setHasSettled(false);
        }
      },
      { threshold, rootMargin }
    );

    observer.observe(node);

    return () => {
      observer.disconnect();
    };
  }, [threshold, rootMargin, once]);

  // Clear inline reveal transform/delay once entrance finishes so CSS hover/focus transitions never glitch or stall
  useEffect(() => {
    if (!isVisible) return;
    const timer = setTimeout(() => {
      setHasSettled(true);
    }, delay + duration + 40);
    return () => clearTimeout(timer);
  }, [isVisible, delay, duration]);

  const getInitialTransform = () => {
    switch (direction) {
      case 'left':
        return `translate3d(-${distance}px, 16px, 0) scale(0.97)`;
      case 'right':
        return `translate3d(${distance}px, 16px, 0) scale(0.97)`;
      case 'down':
        return `translate3d(0, -${distance}px, 0) scale(0.98)`;
      case 'up':
      default:
        return `translate3d(0, ${distance}px, 0) scale(0.98)`;
    }
  };

  const combinedStyle = hasSettled
    ? { ...style }
    : {
        ...style,
        opacity: isVisible ? 1 : 0,
        transform: isVisible ? 'translate3d(0, 0, 0) scale(1)' : getInitialTransform(),
        transitionProperty: 'opacity, transform',
        transitionDuration: `${duration}ms`,
        transitionTimingFunction: 'cubic-bezier(0.22, 1, 0.36, 1)',
        transitionDelay: `${delay}ms`,
        willChange: 'opacity, transform',
      };

  return (
    <Component
      ref={ref}
      className={`reveal-on-scroll ${isVisible ? 'is-revealed' : ''} ${className}`.trim()}
      style={combinedStyle}
      {...rest}
    >
      {children}
    </Component>
  );
}
