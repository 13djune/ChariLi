import React, { useEffect, useRef } from 'react';

export default function CameraViewfinder() {
  const containerRef = useRef(null);
  const crosshairRef = useRef(null);
  const vignetteRef = useRef(null);
  const hudRef = useRef(null);
  const isoRef = useRef(null);
  const shutterRef = useRef(null);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    let rafId = null;
    let clientX = 0;
    let clientY = 0;
    let isPointerInside = false;

    const hideOverlay = () => {
      isPointerInside = false;
      if (rafId) {
        cancelAnimationFrame(rafId);
        rafId = null;
      }
      if (crosshairRef.current) crosshairRef.current.style.opacity = '0';
      if (vignetteRef.current) vignetteRef.current.style.opacity = '0';
      if (hudRef.current) hudRef.current.style.opacity = '0';
    };

    const renderFrame = () => {
      rafId = null;
      if (!isPointerInside) return;

      // Always read live bounding rect inside rAF so scroll, resize, or route transitions never desync the cursor
      const rect = container.getBoundingClientRect();
      const relX = clientX - rect.left;
      const relY = clientY - rect.top;

      if (
        rect.width <= 0 ||
        rect.height <= 0 ||
        relX < 0 ||
        relY < 0 ||
        relX > rect.width ||
        relY > rect.height
      ) {
        hideOverlay();
        return;
      }

      const normX = Math.max(0, Math.min(1, relX / rect.width));
      const normY = Math.max(0, Math.min(1, relY / rect.height));

      if (crosshairRef.current) {
        crosshairRef.current.style.transform = `translate3d(${relX}px, ${relY}px, 0) translate(-50%, -50%)`;
        crosshairRef.current.style.opacity = '1';
      }
      if (vignetteRef.current) {
        vignetteRef.current.style.opacity = '0.14';
      }
      if (hudRef.current) {
        hudRef.current.style.opacity = '1';
      }
      if (isoRef.current) {
        const iso = Math.round(normX * 3100 + 100);
        isoRef.current.textContent = `ISO ${iso}`;
      }
      if (shutterRef.current) {
        const shutter = Math.round(normY * 970 + 30);
        shutterRef.current.textContent = `1/${shutter}`;
      }
    };

    const scheduleRender = () => {
      if (!rafId) {
        rafId = requestAnimationFrame(renderFrame);
      }
    };

    const handlePointerMove = (e) => {
      if (e.pointerType === 'touch') return;
      clientX = e.clientX;
      clientY = e.clientY;
      isPointerInside = true;
      scheduleRender();
    };

    const handleScroll = () => {
      if (isPointerInside) {
        scheduleRender();
      }
    };

    container.addEventListener('pointermove', handlePointerMove, { passive: true });
    container.addEventListener('pointerleave', hideOverlay);
    window.addEventListener('scroll', handleScroll, { passive: true });
    window.addEventListener('blur', hideOverlay);

    return () => {
      if (rafId) cancelAnimationFrame(rafId);
      container.removeEventListener('pointermove', handlePointerMove);
      container.removeEventListener('pointerleave', hideOverlay);
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('blur', hideOverlay);
    };
  }, []);

  return (
    <div
      ref={containerRef}
      className="absolute inset-0 overflow-hidden pointer-events-auto select-none"
      style={{ cursor: 'crosshair' }}
    >
      {/* Subtle viewfinder vignette */}
      <div
        ref={vignetteRef}
        className="absolute inset-0 bg-black pointer-events-none transition-opacity duration-300"
        style={{ opacity: 0 }}
      />

      {/* Corner guides (signature yellow in both day & night) */}
      <div className="absolute top-6 left-6 sm:top-8 sm:left-8 w-12 h-12 sm:w-16 sm:h-16 border-t-2 border-l-2 border-primary pointer-events-none" />
      <div className="absolute top-6 right-6 sm:top-8 sm:right-8 w-12 h-12 sm:w-16 sm:h-16 border-t-2 border-r-2 border-primary pointer-events-none" />
      <div className="absolute bottom-6 left-6 sm:bottom-8 sm:left-8 w-12 h-12 sm:w-16 sm:h-16 border-b-2 border-l-2 border-primary pointer-events-none" />
      <div className="absolute bottom-6 right-6 sm:bottom-8 sm:right-8 w-12 h-12 sm:w-16 sm:h-16 border-b-2 border-r-2 border-primary pointer-events-none" />

      {/* Crosshair following pointer via live rect + GPU transform */}
      <div
        ref={crosshairRef}
        className="absolute top-0 left-0 pointer-events-none transition-opacity duration-150 will-change-transform"
        style={{ opacity: 0 }}
      >
        <div className="w-12 h-12 border-2 border-primary rounded-sm relative flex items-center justify-center shadow-[0_0_0_1px_rgba(17,17,17,0.35)]">
          <div className="w-1.5 h-1.5 bg-primary rounded-full ring-1 ring-[#111111]/40" />
          <div className="absolute top-1/2 -left-2.5 w-2 h-[2px] bg-primary" />
          <div className="absolute top-1/2 -right-2.5 w-2 h-[2px] bg-primary" />
          <div className="absolute -top-2.5 left-1/2 w-[2px] h-2 bg-primary" />
          <div className="absolute -bottom-2.5 left-1/2 w-[2px] h-2 bg-primary" />
        </div>
      </div>

      {/* Dynamic Camera Data Readout (high contrast badge in both modes) */}
      <div
        ref={hudRef}
        className="absolute bottom-6 sm:bottom-8 left-1/2 -translate-x-1/2 flex items-center gap-4 sm:gap-6 px-4 py-1.5 rounded-full bg-[#111111]/90 text-[#FFE600] border border-primary/70 font-mono text-xs md:text-sm font-semibold pointer-events-none transition-opacity duration-200 tabular-nums whitespace-nowrap"
        style={{ opacity: 0 }}
      >
        <span ref={isoRef}>ISO 100</span>
        <span ref={shutterRef}>1/30</span>
        <span>F2.8</span>
        <span className="inline-flex items-center gap-1.5">
          <span className="w-2 h-2 rounded-full bg-[#FF3B30] animate-pulse" aria-hidden="true" />
          REC
        </span>
      </div>

      {/* Rule-of-thirds grid lines */}
      <div className="absolute inset-0 pointer-events-none flex opacity-25">
        <div className="w-1/3 h-full border-r border-primary" />
        <div className="w-1/3 h-full border-r border-primary" />
      </div>
      <div className="absolute inset-0 pointer-events-none flex flex-col opacity-25">
        <div className="h-1/3 w-full border-b border-primary" />
        <div className="h-1/3 w-full border-b border-primary" />
      </div>
    </div>
  );
}
