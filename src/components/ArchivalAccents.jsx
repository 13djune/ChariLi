import React from 'react';

/**
 * Metallic wire paperclip SVG that clips onto the top edge of a card or photo frame.
 */
export function PaperclipSvg({ className = '' }) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 36 76"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={`pointer-events-none select-none ${className}`}
    >
      <path
        d="M11 22V56C11 63.1797 16.8203 69 24 69C31.1797 69 37 63.1797 37 56V16C37 10.4772 32.5228 6 27 6C21.4772 6 17 10.4772 17 16V52C17 55.3137 19.6863 58 23 58C26.3137 58 29 55.3137 29 52V20"
        transform="translate(-6, 0)"
        stroke="currentColor"
        strokeWidth="2.6"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

/**
 * Crisp, instantly recognizable classic angled pushpin ("chincheta") with 3D head bevel,
 * pinched spool waist, flared base flange, metallic steel needle, pinhole, and cast paper shadow.
 */
export function PushpinSvg({ className = '' }) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 56 58"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={`pointer-events-none select-none ${className}`}
    >
      {/* Realistic diagonal cast shadow across the paper from the pin & head */}
      <path
        d="M23 47.5L36.5 41C42.5 39 48 41.5 47 45.2C46 48.6 38.5 50.2 31 49.5L23 47.5Z"
        fill="rgba(0,0,0,0.22)"
      />
      {/* Pinhole where the metal needle enters the card */}
      <ellipse cx="22.2" cy="47.5" rx="2.8" ry="1.8" fill="#111111" />

      {/* Tapered metallic steel needle going into the pinhole */}
      <path
        d="M26.8 33.5L22.2 47.4L29.6 34.4Z"
        fill="#DCE1EB"
        stroke="#111111"
        strokeWidth="1.8"
        strokeLinejoin="round"
      />
      <path
        d="M28.1 34L22.7 46.6L29.3 34.4Z"
        fill="#8E96A6"
      />

      {/* Angled classic pushpin plastic body */}
      <g transform="rotate(20 31 24)">
        {/* Lower flared base flange (3D underside rim) */}
        <ellipse
          cx="30"
          cy="31.5"
          rx="12.5"
          ry="5.2"
          fill="#C99A00"
          stroke="#111111"
          strokeWidth="2"
        />
        {/* Lower flared base flange (top surface) */}
        <ellipse
          cx="30"
          cy="29.4"
          rx="12.2"
          ry="4.9"
          fill="var(--primary-color)"
          stroke="#111111"
          strokeWidth="2"
        />
        {/* Pinched hourglass spool neck */}
        <path
          d="M23.6 15.6C25.2 20.4 25.1 24.4 22.8 28.6C25.8 30.8 34.2 30.8 37.2 28.6C34.9 24.4 34.8 20.4 36.4 15.6Z"
          fill="var(--primary-color)"
          stroke="#111111"
          strokeWidth="2"
          strokeLinejoin="round"
        />
        {/* Subtle shading on right half of neck for 3D depth */}
        <path
          d="M31.2 16.5C31.5 21 31.8 25.2 33.4 29.2C35 29 36.1 28.6 36.6 28.2C34.5 24.3 34.4 20.5 35.8 16.2Z"
          fill="rgba(0,0,0,0.18)"
        />
        {/* Top wide head cap (3D side bevel) */}
        <ellipse
          cx="30"
          cy="14.6"
          rx="13.8"
          ry="6"
          fill="#C99A00"
          stroke="#111111"
          strokeWidth="2"
        />
        {/* Top wide head cap (bright face) */}
        <ellipse
          cx="30"
          cy="12.2"
          rx="13.6"
          ry="5.8"
          fill="var(--primary-color)"
          stroke="#111111"
          strokeWidth="2"
        />
        {/* Subtle inner concave dish rim on top of thumbtack */}
        <ellipse
          cx="30"
          cy="12.2"
          rx="8.8"
          ry="3.4"
          stroke="#111111"
          strokeWidth="1.2"
          strokeOpacity="0.32"
        />
        {/* Crisp curved specular white shine */}
        <path
          d="M21 10.7C23.1 8.8 27.6 8 32.4 8.5"
          stroke="#FFFFFF"
          strokeWidth="2.2"
          strokeLinecap="round"
          opacity="0.92"
        />
      </g>
    </svg>
  );
}

export { PushpinSvg as BrassRivetSvg };

/**
 * Mini archival barcode + monospace serial code strip.
 */
export function BarcodeTag({ code = 'ARCH-2026', className = '' }) {
  const bars = [2, 1, 3, 1, 1, 2, 4, 1, 2, 1, 3, 2, 1, 1, 3, 1, 2, 1, 2];
  let xOffset = 0;

  return (
    <div
      aria-hidden="true"
      className={`inline-flex items-center gap-2 select-none pointer-events-none ${className}`}
    >
      <svg
        width="64"
        height="18"
        viewBox="0 0 64 18"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="shrink-0"
      >
        {bars.map((w, i) => {
          const x = xOffset;
          xOffset += w + (i % 2 === 0 ? 1.4 : 1);
          return (
            <rect
              key={i}
              x={x}
              y="1"
              width={w * 0.85}
              height="16"
              fill="currentColor"
            />
          );
        })}
      </svg>
      <span className="archival-mono text-[10px] tracking-[0.18em] uppercase font-semibold">
        {code}
      </span>
    </div>
  );
}

/**
 * Hand-drawn double-oval organic circle SVG (inspired by archival zine reference).
 */
export function HandDrawnCircleSvg({ className = '' }) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 260 84"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={`pointer-events-none select-none ${className}`}
      preserveAspectRatio="none"
    >
      <path
        d="M16 44C14 21 67 9 133 10C199 11 247 23 245 43C243 63 190 74 126 73C62 72 15 59 19 40C22 25 74 14 138 15"
        stroke="currentColor"
        strokeWidth="2.2"
        strokeLinecap="round"
        strokeDasharray="3 1"
      />
      <path
        d="M8 47C11 25 63 14 131 13C198 12 251 26 249 46C247 66 194 77 125 76C58 75 10 61 14 42"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        opacity="0.7"
      />
    </svg>
  );
}

/**
 * Subtle organic hand-drawn brush underline SVG.
 */
export function HandDrawnUnderlineSvg({ className = '' }) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 220 14"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={`pointer-events-none select-none ${className}`}
      preserveAspectRatio="none"
    >
      <path
        d="M3 9.5C54 3.5 148 2.5 217 8.5"
        stroke="currentColor"
        strokeWidth="2.6"
        strokeLinecap="round"
      />
      <path
        d="M18 12C76 7.5 152 7 206 11"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        opacity="0.75"
      />
    </svg>
  );
}

/**
 * Vintage scalloped postage-stamp corner emblem SVG.
 */
export function PostageStampBadge({ year = '2026', label = 'ARCHIVE', className = '' }) {
  return (
    <div
      aria-hidden="true"
      className={`stamp-badge inline-flex flex-col items-center justify-center px-2.5 py-1.5 select-none pointer-events-none ${className}`}
    >
      <span className="archival-mono text-[9px] tracking-[0.2em] uppercase leading-none font-bold">
        {label}
      </span>
      <span className="font-heading text-xs tracking-wider leading-tight mt-0.5">
        ★ {year} ★
      </span>
    </div>
  );
}
