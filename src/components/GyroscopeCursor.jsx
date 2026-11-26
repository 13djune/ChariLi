import React, {
  useEffect,
  useRef,
  useState,
  forwardRef,
  useImperativeHandle,
} from 'react';

/**
 * GyroscopeCursor (React Bits Pro - Tailwind adaptation)
 * An arrow cursor that dynamically turns toward the direction it moves.
 * Adapts stroke color automatically: black (#000000) in day mode, white (#FFFFFF) in night mode.
 */
const GyroscopeCursor = forwardRef(function GyroscopeCursor(
  {
    color = 'var(--primary-color)',
    strokeLight = '#000000',
    strokeDark = '#FFFFFF',
    strokeWidth = 2.2,
    size = 28,
    smoothing = 0.18,
    rotationSmoothing = 0.2,
    initialAngle = -45,
    className = '',
  },
  ref
) {
  const cursorRef = useRef(null);
  const arrowGroupRef = useRef(null);
  const rippleRef = useRef(null);

  const [isDark, setIsDark] = useState(() =>
    typeof document !== 'undefined'
      ? document.documentElement.classList.contains('dark')
      : false
  );
  const [visible, setVisible] = useState(false);
  const [isTouch, setIsTouch] = useState(false);
  const [label, setLabel] = useState('');

  const stateRef = useRef({
    targetX: -100,
    targetY: -100,
    x: -100,
    y: -100,
    prevX: -100,
    prevY: -100,
    angle: initialAngle,
    targetAngle: initialAngle,
    scale: 1,
    targetScale: 1,
    wiggleOffset: 0,
    initialized: false,
  });

  // Observe light/dark theme changes on <html>
  useEffect(() => {
    const root = document.documentElement;
    const updateTheme = () => {
      setIsDark(root.classList.contains('dark'));
    };
    updateTheme();

    const observer = new MutationObserver((mutations) => {
      for (const m of mutations) {
        if (m.attributeName === 'class') {
          updateTheme();
        }
      }
    });
    observer.observe(root, { attributes: true, attributeFilter: ['class'] });
    return () => observer.disconnect();
  }, []);

  // Expose scriptable methods (moveTo, click, wiggle)
  useImperativeHandle(ref, () => ({
    moveTo(x, y) {
      const s = stateRef.current;
      const dx = x - s.x;
      const dy = y - s.y;
      if (Math.hypot(dx, dy) > 2) {
        s.targetAngle = (Math.atan2(dy, dx) * 180) / Math.PI + 90;
      }
      s.targetX = x;
      s.targetY = y;
      setVisible(true);
    },
    click() {
      const s = stateRef.current;
      s.targetScale = 0.8;
      setTimeout(() => {
        s.targetScale = 1;
      }, 150);
    },
    wiggle() {
      const s = stateRef.current;
      let step = 0;
      const interval = setInterval(() => {
        step += 1;
        s.wiggleOffset = Math.sin(step * 1.8) * 18;
        if (step > 8) {
          s.wiggleOffset = 0;
          clearInterval(interval);
        }
      }, 35);
    },
  }));

  useEffect(() => {
    if (typeof window === 'undefined') return;
    const coarseQuery = window.matchMedia('(pointer: coarse)');
    if (coarseQuery.matches) {
      setIsTouch(true);
      return;
    }

    let rafId;
    const s = stateRef.current;

    const normalizeAngleDelta = (from, to) => {
      let delta = ((to - from + 180) % 360) - 180;
      if (delta < -180) delta += 360;
      return delta;
    };

    const handleMouseMove = (e) => {
      const { clientX, clientY } = e;

      if (!s.initialized) {
        s.x = clientX;
        s.y = clientY;
        s.prevX = clientX;
        s.prevY = clientY;
        s.targetX = clientX;
        s.targetY = clientY;
        s.initialized = true;
      } else {
        s.targetX = clientX;
        s.targetY = clientY;
      }

      const dx = clientX - s.prevX;
      const dy = clientY - s.prevY;
      const speed = Math.hypot(dx, dy);

      // Update arrow heading when movement exceeds threshold
      if (speed > 1.5) {
        // +90deg because the SVG arrow points straight up (0, -1) at 0deg
        const rawAngle = (Math.atan2(dy, dx) * 180) / Math.PI + 90;
        const delta = normalizeAngleDelta(s.targetAngle, rawAngle);
        s.targetAngle = s.targetAngle + delta;
        s.prevX = clientX;
        s.prevY = clientY;
      }

      // Check if hovering an interactive element or data-cursor-label
      const targetEl = e.target?.closest?.('[data-cursor-label]');
      setLabel(targetEl ? targetEl.getAttribute('data-cursor-label') || '' : '');

      const interactiveEl = e.target?.closest?.(
        'a, button, [role="button"], input, textarea, select'
      );
      s.targetScale = interactiveEl ? 1.18 : 1;

      setVisible(true);
    };

    const handleMouseDown = () => {
      s.targetScale = 0.82;
      if (rippleRef.current) {
        rippleRef.current.animate(
          [
            { transform: 'translate(-50%, -50%) scale(0.4)', opacity: 0.7 },
            { transform: 'translate(-50%, -50%) scale(2.2)', opacity: 0 },
          ],
          { duration: 380, easing: 'cubic-bezier(0.16, 1, 0.3, 1)' }
        );
      }
    };

    const handleMouseUp = () => {
      s.targetScale = 1;
    };

    const handleMouseLeave = () => {
      setVisible(false);
    };

    const animate = () => {
      s.x += (s.targetX - s.x) * smoothing;
      s.y += (s.targetY - s.y) * smoothing;

      const angleDiff = normalizeAngleDelta(s.angle, s.targetAngle);
      s.angle += angleDiff * rotationSmoothing;
      s.scale += (s.targetScale - s.scale) * 0.22;

      if (cursorRef.current) {
        cursorRef.current.style.transform = `translate3d(${s.x}px, ${s.y}px, 0)`;
      }
      if (arrowGroupRef.current) {
        arrowGroupRef.current.style.transform = `rotate(${
          s.angle + s.wiggleOffset
        }deg) scale(${s.scale})`;
      }

      rafId = requestAnimationFrame(animate);
    };

    window.addEventListener('mousemove', handleMouseMove, { passive: true });
    window.addEventListener('mousedown', handleMouseDown, { passive: true });
    window.addEventListener('mouseup', handleMouseUp, { passive: true });
    document.addEventListener('mouseleave', handleMouseLeave);
    rafId = requestAnimationFrame(animate);

    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('mousedown', handleMouseDown);
      window.removeEventListener('mouseup', handleMouseUp);
      document.removeEventListener('mouseleave', handleMouseLeave);
      cancelAnimationFrame(rafId);
    };
  }, [smoothing, rotationSmoothing]);

  if (isTouch) return null;

  const activeStroke = isDark ? strokeDark : strokeLight;

  return (
    <div
      ref={cursorRef}
      aria-hidden="true"
      className={`fixed top-0 left-0 z-[10005] pointer-events-none select-none transition-opacity duration-200 will-change-transform ${
        visible ? 'opacity-100' : 'opacity-0'
      } ${className}`}
      style={{
        marginLeft: -size / 2,
        marginTop: -size / 2,
        width: size,
        height: size,
      }}
    >
      {/* Click ripple */}
      <span
        ref={rippleRef}
        className="absolute left-1/2 top-1/2 w-8 h-8 rounded-full opacity-0 pointer-events-none"
        style={{
          border: `2px solid ${activeStroke}`,
          backgroundColor: color,
        }}
      />

      {/* Rotating gyroscope arrow */}
      <div
        ref={arrowGroupRef}
        className="w-full h-full flex items-center justify-center will-change-transform"
        style={{ transformOrigin: '50% 50%' }}
      >
        <svg
          width={size}
          height={size}
          viewBox="0 0 24 24"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="drop-shadow-md"
        >
          <path
            d="M12 2L19.5 20.5L12 16.2L4.5 20.5L12 2Z"
            fill={color}
            stroke={activeStroke}
            strokeWidth={strokeWidth}
            strokeLinejoin="round"
            strokeLinecap="round"
          />
        </svg>
      </div>

      {/* Optional floating label */}
      {label && (
        <span
          className="absolute left-full top-1/2 -translate-y-1/2 ml-2 px-2.5 py-1 rounded-full text-xs font-heading whitespace-nowrap shadow-sm"
          style={{
            backgroundColor: color,
            color: '#040316',
            border: `1.5px solid ${activeStroke}`,
          }}
        >
          {label}
        </span>
      )}
    </div>
  );
});

export default GyroscopeCursor;
