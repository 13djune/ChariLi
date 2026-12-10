import React from 'react';
import { motion } from 'framer-motion';

export function ProjectMediaSkeleton({ className = '' }) {
  return (
    <div
      aria-hidden="true"
      className={`skeleton-shimmer flex items-center justify-center border border-text/10 ${className}`}
    >
      <div className="flex flex-col items-center gap-2 text-text/20">
        <svg
          width="32"
          height="32"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <rect x="3" y="3" width="18" height="18" rx="3" />
          <circle cx="8.5" cy="8.5" r="1.5" />
          <path d="M21 15l-5-5L5 21" />
        </svg>
      </div>
      <span className="absolute bottom-3 right-3 w-10 h-10 rounded-full bg-text/15 border border-text/20" />
    </div>
  );
}

export default function ProjectCardSkeleton({ count = 3 }) {
  return (
    <div
      role="status"
      aria-busy="true"
      aria-label="Cargando proyectos"
    >
      {Array.from({ length: count }).map((_, idx) => (
        <motion.div
          key={`project-skeleton-${idx}`}
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -8 }}
          transition={{
            duration: 0.22,
            delay: idx * 0.04,
            ease: [0.22, 1, 0.36, 1],
          }}
          className="py-10 border-t-2 px-0 border-primary/50 max-w-full space-y-8"
        >
          {/* Card Header Skeleton */}
          <div className="flex flex-col sm:flex-row sm:justify-between sm:items-start gap-4 mb-3">
            <div className="flex flex-col gap-3 min-w-0">
              <div className="flex items-baseline gap-3">
                <div className="h-8 sm:h-9 w-48 sm:w-64 rounded-lg skeleton-shimmer" />
                <div className="h-4 w-12 rounded-md skeleton-shimmer" />
              </div>

              {/* Category Tag Pill Skeletons */}
              <div className="flex flex-wrap items-center gap-2">
                <div className="h-6 w-24 rounded-full skeleton-shimmer border border-text/15" />
                <div className="h-6 w-32 rounded-full skeleton-shimmer border border-text/15" />
                {idx % 2 === 0 && (
                  <div className="h-6 w-28 rounded-full skeleton-shimmer border border-text/15" />
                )}
              </div>
            </div>

            {/* Action Button Skeleton */}
            <div className="h-11 w-32 rounded-full skeleton-shimmer border border-text/15 shrink-0" />
          </div>

          {/* Horizontal Media Track Skeleton */}
          <div className="overflow-hidden py-5">
            <div className="flex gap-6">
              {Array.from({ length: 4 }).map((__, mediaIdx) => (
                <div
                  key={`skeleton-media-${idx}-${mediaIdx}`}
                  className="shrink-0 relative w-[280px] sm:w-[320px] md:w-[450px] h-[320px] md:h-[400px] rounded-xl overflow-hidden shadow-lg"
                >
                  <ProjectMediaSkeleton className="w-full h-full rounded-xl" />
                </div>
              ))}
            </div>
          </div>
        </motion.div>
      ))}
      <span className="sr-only">Cargando tarjetas de proyectos...</span>
    </div>
  );
}
