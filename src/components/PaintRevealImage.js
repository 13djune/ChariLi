import { useRef, useEffect, forwardRef, useImperativeHandle, useCallback } from 'react';
import { ASSETS, getHeroSrcSet } from '../constants/assets';

const PaintRevealHero = forwardRef(function PaintRevealHero(
  { onFirstInteract, onRevealChange },
  ref
) {
  const canvasRef = useRef(null);
  const containerRef = useRef(null);
  const offscreenCanvasRef = useRef(null);
  const hasPaintedRef = useRef(false);
  const hasInteractedRef = useRef(false);
  const revealAnimRef = useRef(null);
  const pendingPointRef = useRef(null);
  const sprayRafRef = useRef(null);

  const getCurrentBackgroundColor = () => {
    const root = document.documentElement;
    const computed = getComputedStyle(root);
    return computed.getPropertyValue('--bg-color').trim() || '#ffffff';
  };

  const notifyFirstInteract = useCallback(() => {
    if (!hasInteractedRef.current) {
      hasInteractedRef.current = true;
      onFirstInteract?.();
    }
  }, [onFirstInteract]);

  const drawSprayAt = useCallback((ctx, x, y, radius = 72) => {
    const gradient = ctx.createRadialGradient(x, y, 0, x, y, radius);
    gradient.addColorStop(0, 'rgba(0,0,0,1)');
    gradient.addColorStop(0.42, 'rgba(0,0,0,0.45)');
    gradient.addColorStop(0.72, 'rgba(0,0,0,0.12)');
    gradient.addColorStop(1, 'rgba(0,0,0,0)');
    ctx.globalCompositeOperation = 'destination-out';
    ctx.fillStyle = gradient;
    ctx.beginPath();
    ctx.arc(x, y, radius, 0, Math.PI * 2);
    ctx.fill();
  }, []);

  const sprayAtClientPoint = useCallback(
    (clientX, clientY, radius = 72) => {
      if (typeof clientX !== 'number' || typeof clientY !== 'number') return;
      pendingPointRef.current = { clientX, clientY, radius };

      if (sprayRafRef.current) return;

      sprayRafRef.current = requestAnimationFrame(() => {
        sprayRafRef.current = null;
        const point = pendingPointRef.current;
        if (!point) return;

        const canvas = canvasRef.current;
        if (!canvas || canvas.width <= 0 || canvas.height <= 0) return;
        const ctx = canvas.getContext('2d', { willReadFrequently: true });
        if (!ctx) return;

        const rect = canvas.getBoundingClientRect();
        const x = point.clientX - rect.left;
        const y = point.clientY - rect.top;

        if (x < -point.radius || y < -point.radius || x > rect.width + point.radius || y > rect.height + point.radius) {
          return;
        }

        drawSprayAt(ctx, x, y, point.radius);
        notifyFirstInteract();
      });
    },
    [drawSprayAt, notifyFirstInteract]
  );

  const revealCanvas = useCallback(() => {
    const canvas = canvasRef.current;
    if (!canvas || canvas.width <= 0 || canvas.height <= 0) return;
    const ctx = canvas.getContext('2d', { willReadFrequently: true });
    if (!ctx) return;

    if (revealAnimRef.current) {
      cancelAnimationFrame(revealAnimRef.current);
    }

    notifyFirstInteract();
    onRevealChange?.(true);

    const width = canvas.width;
    const height = canvas.height;
    const maxRadius = Math.hypot(width, height) * 0.65;
    let progress = 0;

    const animateFullReveal = () => {
      progress += 0.032;
      if (progress >= 1) {
        ctx.globalCompositeOperation = 'destination-out';
        ctx.fillStyle = 'rgba(0,0,0,1)';
        ctx.fillRect(0, 0, width, height);
        revealAnimRef.current = null;
        return;
      }

      // Organic sweeping brush strokes + expanding center mist
      const eased = 1 - Math.pow(1 - progress, 3);
      const x1 = width * (0.1 + 0.8 * eased);
      const y1 = height * 0.5 + Math.sin(progress * Math.PI * 5) * (height * 0.34);
      const x2 = width * (0.9 - 0.8 * eased);
      const y2 = height * 0.5 - Math.cos(progress * Math.PI * 4) * (height * 0.32);

      drawSprayAt(ctx, x1, y1, Math.max(95, width * 0.16));
      drawSprayAt(ctx, x2, y2, Math.max(95, width * 0.16));
      drawSprayAt(ctx, width * 0.5, height * 0.5, maxRadius * eased * 0.9);

      revealAnimRef.current = requestAnimationFrame(animateFullReveal);
    };

    revealAnimRef.current = requestAnimationFrame(animateFullReveal);
  }, [drawSprayAt, notifyFirstInteract, onRevealChange]);

  useImperativeHandle(
    ref,
    () => ({
      sprayAtClientPoint,
      revealCanvas,
    }),
    [sprayAtClientPoint, revealCanvas]
  );

  useEffect(() => {
    const canvas = canvasRef.current;
    const container = containerRef.current;
    if (!canvas || !container) return;

    if (!offscreenCanvasRef.current) {
      offscreenCanvasRef.current = document.createElement('canvas');
    }

    const paintCanvasBackground = () => {
      if (!canvasRef.current || !containerRef.current) return;

      const width = containerRef.current.offsetWidth;
      const height = containerRef.current.offsetHeight;
      if (width <= 0 || height <= 0) return;

      const ctx = canvas.getContext('2d', { willReadFrequently: true });
      const offscreenCanvas = offscreenCanvasRef.current;
      const offscreenCtx = offscreenCanvas.getContext('2d');
      if (!ctx || !offscreenCtx) return;

      if (!hasPaintedRef.current || canvas.width !== width || canvas.height !== height) {
        let existingData = null;
        if (hasPaintedRef.current && canvas.width > 0 && canvas.height > 0) {
          existingData = ctx.getImageData(0, 0, canvas.width, canvas.height);
        }

        canvas.width = width;
        canvas.height = height;
        offscreenCanvas.width = width;
        offscreenCanvas.height = height;

        ctx.globalCompositeOperation = 'source-over';
        ctx.fillStyle = getCurrentBackgroundColor();
        ctx.fillRect(0, 0, width, height);

        offscreenCtx.fillStyle = getCurrentBackgroundColor();
        offscreenCtx.fillRect(0, 0, width, height);

        if (existingData && offscreenCanvas.width > 0 && offscreenCanvas.height > 0) {
          offscreenCtx.putImageData(existingData, 0, 0);
          ctx.drawImage(offscreenCanvas, 0, 0);
        }

        hasPaintedRef.current = true;
      } else {
        const currentData = ctx.getImageData(0, 0, width, height);

        ctx.globalCompositeOperation = 'source-over';
        ctx.fillStyle = getCurrentBackgroundColor();
        ctx.fillRect(0, 0, width, height);

        const newData = ctx.getImageData(0, 0, width, height);
        for (let i = 3; i < newData.data.length; i += 4) {
          newData.data[i] = currentData.data[i];
        }
        ctx.putImageData(newData, 0, 0);
      }
    };

    paintCanvasBackground();

    window.addEventListener('resize', paintCanvasBackground);

    let resizeObserver = null;
    if (typeof ResizeObserver !== 'undefined') {
      resizeObserver = new ResizeObserver(() => {
        paintCanvasBackground();
      });
      resizeObserver.observe(container);
    }

    const observer = new MutationObserver((mutations) => {
      mutations.forEach((mutation) => {
        if (mutation.attributeName === 'class') {
          paintCanvasBackground();
        }
      });
    });

    observer.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ['class'],
    });

    return () => {
      window.removeEventListener('resize', paintCanvasBackground);
      if (resizeObserver) resizeObserver.disconnect();
      observer.disconnect();
      if (sprayRafRef.current) cancelAnimationFrame(sprayRafRef.current);
      if (revealAnimRef.current) cancelAnimationFrame(revealAnimRef.current);
    };
  }, []);

  // Gentle auto-spray intro stroke on touch/mobile devices so the canvas never starts as a solid void
  useEffect(() => {
    const isTouchOrMobile =
      window.innerWidth < 768 ||
      (window.matchMedia && window.matchMedia('(pointer: coarse)').matches);
    if (!isTouchOrMobile) return;

    let animationFrameId;
    let progress = 0;

    const timeoutId = setTimeout(() => {
      const canvas = canvasRef.current;
      if (!canvas || canvas.width <= 0 || canvas.height <= 0) return;
      const ctx = canvas.getContext('2d', { willReadFrequently: true });
      if (!ctx) return;

      const width = canvas.width;
      const height = canvas.height;

      const animateSpray = () => {
        progress += 0.012;
        if (progress > 1) {
          cancelAnimationFrame(animationFrameId);
          return;
        }

        const x = width * 0.5 + Math.sin(progress * Math.PI * 5) * (width * 0.36);
        const y = height * 0.14 + height * 0.72 * progress;

        drawSprayAt(ctx, x, y, 64);
        drawSprayAt(ctx, x + 16, y, 52);
        drawSprayAt(ctx, x - 16, y, 52);

        animationFrameId = requestAnimationFrame(animateSpray);
      };

      animateSpray();
    }, 600);

    return () => {
      clearTimeout(timeoutId);
      if (animationFrameId) cancelAnimationFrame(animationFrameId);
    };
  }, [drawSprayAt]);

  const handlePointerInput = (e) => {
    const touch = e.touches && e.touches[0];
    const clientX = touch ? touch.clientX : e.clientX;
    const clientY = touch ? touch.clientY : e.clientY;
    sprayAtClientPoint(clientX, clientY, touch ? 64 : 74);
  };

  return (
    <div
      ref={containerRef}
      className="relative w-full h-[100dvh] overflow-hidden bg-background"
      onMouseMove={handlePointerInput}
      onTouchStart={handlePointerInput}
      onTouchMove={handlePointerInput}
      style={{ cursor: 'url(/img/Graffiti_cursor.png) 10 10, crosshair' }}
    >
      {/* Imagen de fondo original */}
      <img
        loading="eager"
        decoding="async"
        fetchPriority="high"
        src={ASSETS.HERO}
        srcSet={getHeroSrcSet()}
        sizes="100vw"
        alt="Fotografía editorial de Chari Li"
        className="absolute top-0 left-0 w-full h-full object-cover"
      />

      {/* Capa semitransparente para contraste */}
      <div className="absolute top-0 left-0 w-full h-full bg-[rgba(255,255,255,0.42)] dark:bg-[rgba(0,0,0,0.48)] z-[1] pointer-events-none" />

      {/* Canvas interactivo encima */}
      <canvas
        ref={canvasRef}
        className="absolute top-0 left-0 w-full h-full z-[2]"
      />
    </div>
  );
});

export default PaintRevealHero;
