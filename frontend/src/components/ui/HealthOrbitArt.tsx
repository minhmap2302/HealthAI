/**
 * Original CaloViet Health Orbit (CDL v1.3 — Health Bento Space).
 * Pure inline SVG brand illustration combining:
 * - Concept A's sculpted 3D monochrome sphere, intersecting 3D back/front orbital rings,
 *   and subtle deep-space luminance.
 * - Concept B's calibrated astrolabe precision and restrained champagne-gold (#D6B77A) brand accents.
 * - Restrained nutrition-oriented iconography (energy flame, protein hexagon, carbohydrate grain,
 *   balanced lipid droplet) + delicate botanical leaf balance motif at the core.
 *
 * Non-negotiable brand rules:
 * - Purely illustrative brand artwork — zero fabricated kcal numbers, zero nutrient measurements,
 *   zero progress percentages, zero clinical/diagnostic imagery, zero canvas, zero external URLs.
 */

export function CaloVietHealthOrbitSvg({
  className = '',
  variant = 'full'
}: {
  className?: string;
  variant?: 'full' | 'compact';
}) {
  const showLegendPills = variant === 'full';

  return (
    <svg
      viewBox="0 0 560 440"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      className={`pointer-events-none select-none ${className}`}
    >
      <defs>
        {/* Restrained monochrome + warm champagne-gold cosmic ambient halo */}
        <radialGradient id="cvHO-halo" cx="50%" cy="48%" r="48%">
          <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.18" />
          <stop offset="34%" stopColor="#D6B77A" stopOpacity="0.065" />
          <stop offset="68%" stopColor="#FFFFFF" stopOpacity="0.02" />
          <stop offset="100%" stopColor="#050505" stopOpacity="0" />
        </radialGradient>

        {/* Smooth 3D sculpted monochrome sphere core */}
        <radialGradient id="cvHO-sphere" cx="31%" cy="27%" r="76%">
          <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.94" />
          <stop offset="17%" stopColor="#D6D6D6" stopOpacity="0.80" />
          <stop offset="39%" stopColor="#4F4F4F" stopOpacity="0.72" />
          <stop offset="66%" stopColor="#141414" stopOpacity="0.96" />
          <stop offset="92%" stopColor="#080808" stopOpacity="1" />
          <stop offset="100%" stopColor="#050505" stopOpacity="1" />
        </radialGradient>

        {/* Subtle warm champagne-gold outer rim sheen on sphere */}
        <radialGradient id="cvHO-rim" cx="50%" cy="50%" r="50%">
          <stop offset="76%" stopColor="#D6B77A" stopOpacity="0" />
          <stop offset="92%" stopColor="#D6B77A" stopOpacity="0.11" />
          <stop offset="100%" stopColor="#FFFFFF" stopOpacity="0.24" />
        </radialGradient>

        {/* Primary foreground orbital ring with restrained gold specular highlight */}
        <linearGradient id="cvHO-ring-primary" x1="8%" y1="30%" x2="92%" y2="70%">
          <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.14" />
          <stop offset="34%" stopColor="#FFFFFF" stopOpacity="0.62" />
          <stop offset="62%" stopColor="#D6B77A" stopOpacity="0.46" />
          <stop offset="100%" stopColor="#FFFFFF" stopOpacity="0.10" />
        </linearGradient>

        <linearGradient id="cvHO-ring-secondary" x1="12%" y1="78%" x2="88%" y2="22%">
          <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.06" />
          <stop offset="50%" stopColor="#FFFFFF" stopOpacity="0.28" />
          <stop offset="100%" stopColor="#D6B77A" stopOpacity="0.16" />
        </linearGradient>

        {/* Warm gold halo for energy node */}
        <radialGradient id="cvHO-gold-glow" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#D6B77A" stopOpacity="0.52" />
          <stop offset="55%" stopColor="#D6B77A" stopOpacity="0.14" />
          <stop offset="100%" stopColor="#D6B77A" stopOpacity="0" />
        </radialGradient>

        <radialGradient id="cvHO-white-glow" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.42" />
          <stop offset="55%" stopColor="#FFFFFF" stopOpacity="0.10" />
          <stop offset="100%" stopColor="#FFFFFF" stopOpacity="0" />
        </radialGradient>

        {/* Axis-aligned rotated clip paths for seamless 3D back/front ring layering */}
        <clipPath id="cvHO-back-neg18">
          <rect x="-120" y="-120" width="800" height="340" transform="rotate(-18 280 220)" />
        </clipPath>
        <clipPath id="cvHO-front-neg18">
          <rect x="-120" y="220" width="800" height="340" transform="rotate(-18 280 220)" />
        </clipPath>
        <clipPath id="cvHO-back-pos24">
          <rect x="-120" y="-120" width="800" height="340" transform="rotate(24 280 220)" />
        </clipPath>
        <clipPath id="cvHO-front-pos24">
          <rect x="-120" y="220" width="800" height="340" transform="rotate(24 280 220)" />
        </clipPath>
        <clipPath id="cvHO-sphere-clip">
          <circle cx="280" cy="220" r="94" />
        </clipPath>
      </defs>

      {/* Subtle architectural precision crosshairs (Concept B DNA) */}
      <line x1="280" y1="22" x2="280" y2="418" stroke="#FFFFFF" strokeOpacity="0.065" strokeWidth="1" />
      <line x1="34" y1="220" x2="526" y2="220" stroke="#FFFFFF" strokeOpacity="0.065" strokeWidth="1" />

      {/* Curated subtle starfield (minimal, non-distracting) */}
      <g>
        {[
          [68, 62, 1.2, 0.45],
          [148, 38, 0.9, 0.32],
          [424, 48, 1.4, 0.52],
          [498, 92, 1.0, 0.36],
          [56, 338, 1.2, 0.42],
          [488, 356, 1.3, 0.46],
          [176, 392, 0.9, 0.32],
          [388, 388, 1.1, 0.38]
        ].map(([cx, cy, r, op], i) => (
          <circle key={i} cx={cx} cy={cy} r={r} fill="#FFFFFF" fillOpacity={op} />
        ))}
        {/* Restrained champagne-gold micro-sparkle */}
        <path d="M424 41 V55 M417 48 H431" stroke="#D6B77A" strokeOpacity="0.55" strokeWidth="0.9" />
      </g>

      {/* Ambient cosmic halo */}
      <circle cx="280" cy="220" r="204" fill="url(#cvHO-halo)" />

      {/* Outer calibrated astrolabe compass ring */}
      <circle cx="280" cy="220" r="186" stroke="#FFFFFF" strokeOpacity="0.07" strokeWidth="1" strokeDasharray="2 6" />
      <circle cx="280" cy="220" r="146" stroke="#FFFFFF" strokeOpacity="0.09" strokeWidth="1" />

      {/* Cardinal precision ticks */}
      <g stroke="#D6B77A" strokeOpacity="0.40" strokeWidth="1.1">
        <line x1="280" y1="68" x2="280" y2="78" />
        <line x1="280" y1="362" x2="280" y2="372" />
        <line x1="128" y1="220" x2="138" y2="220" />
        <line x1="422" y1="220" x2="432" y2="220" />
      </g>

      {/* BACK HALF of 3D tilted orbital rings */}
      <g clipPath="url(#cvHO-back-neg18)">
        <ellipse
          cx="280"
          cy="220"
          rx="218"
          ry="68"
          transform="rotate(-18 280 220)"
          stroke="#FFFFFF"
          strokeOpacity="0.14"
          strokeWidth="1.15"
        />
        <ellipse
          cx="280"
          cy="220"
          rx="172"
          ry="50"
          transform="rotate(-18 280 220)"
          stroke="#D6B77A"
          strokeOpacity="0.16"
          strokeWidth="1"
          strokeDasharray="4 6"
        />
      </g>
      <g clipPath="url(#cvHO-back-pos24)">
        <ellipse
          cx="280"
          cy="220"
          rx="192"
          ry="60"
          transform="rotate(24 280 220)"
          stroke="url(#cvHO-ring-secondary)"
          strokeWidth="1"
        />
      </g>

      {/* CENTRAL SCULPTED 3D NUTRITION CORE SPHERE */}
      <circle cx="280" cy="220" r="94" fill="url(#cvHO-sphere)" />
      <circle cx="280" cy="220" r="94" fill="url(#cvHO-rim)" />

      {/* Delicate balance meridian + botanical nutrition leaf motif inside core */}
      <g clipPath="url(#cvHO-sphere-clip)">
        <ellipse
          cx="280"
          cy="220"
          rx="94"
          ry="31"
          transform="rotate(-18 280 220)"
          stroke="#FFFFFF"
          strokeOpacity="0.16"
          strokeWidth="0.8"
        />
        <ellipse
          cx="280"
          cy="220"
          rx="52"
          ry="94"
          transform="rotate(-18 280 220)"
          stroke="#FFFFFF"
          strokeOpacity="0.12"
          strokeWidth="0.7"
          strokeDasharray="2 5"
        />
        {/* Restrained organic leaf / nutritional vitality emblem etched in center */}
        <g transform="translate(280 220)" opacity="0.72">
          <path
            d="M-16 14 C-16 -6, 0 -20, 20 -20 C20 0, 6 16, -16 14 Z"
            stroke="#D6B77A"
            strokeOpacity="0.78"
            strokeWidth="1.25"
            fill="rgba(214, 183, 122, 0.08)"
          />
          <path
            d="M-16 14 C-4 4, 6 -6, 18 -18"
            stroke="#FFFFFF"
            strokeOpacity="0.55"
            strokeWidth="1"
            strokeLinecap="round"
          />
          <circle cx="2" cy="-2" r="24" stroke="#FFFFFF" strokeOpacity="0.16" strokeWidth="0.9" strokeDasharray="3 4" />
        </g>
      </g>

      {/* Crisp thin luminous border on core sphere */}
      <circle cx="280" cy="220" r="94" stroke="#FFFFFF" strokeOpacity="0.28" strokeWidth="1" />

      {/* FRONT HALF of 3D tilted orbital rings */}
      <g clipPath="url(#cvHO-front-neg18)">
        <ellipse
          cx="280"
          cy="220"
          rx="218"
          ry="68"
          transform="rotate(-18 280 220)"
          stroke="url(#cvHO-ring-primary)"
          strokeWidth="1.55"
        />
        <ellipse
          cx="280"
          cy="220"
          rx="172"
          ry="50"
          transform="rotate(-18 280 220)"
          stroke="#D6B77A"
          strokeOpacity="0.34"
          strokeWidth="1"
          strokeDasharray="4 6"
        />
      </g>
      <g clipPath="url(#cvHO-front-pos24)">
        <ellipse
          cx="280"
          cy="220"
          rx="192"
          ry="60"
          transform="rotate(24 280 220)"
          stroke="url(#cvHO-ring-secondary)"
          strokeWidth="1.15"
        />
      </g>

      {/* === 4 RESTRAINED ORBITAL NUTRITION SYMBOL NODES (Zero Numbers / Zero Measurements) === */}

      {/* 1. ENERGY (Top-Right on primary -18° orbit) — Champagne-Gold Accent */}
      <g transform="translate(476 146)">
        <circle cx="0" cy="0" r="26" fill="url(#cvHO-gold-glow)" />
        <circle cx="0" cy="0" r="16" fill="#0E0E0E" stroke="#D6B77A" strokeOpacity="0.72" strokeWidth="1.2" />
        {/* Flame / Energy vitality glyph */}
        <path
          d="M0 -7.5 C3 -3.5, 5.2 -1, 5.2 2.2 C5.2 5.2, 2.9 7.2, 0 7.2 C-2.9 7.2, -5.2 5.2, -5.2 2.2 C-5.2 -0.2, -3.6 -2.2, -2.2 -3.6 C-2 -1.6, -0.6 -0.8, 0 -7.5 Z"
          stroke="#D6B77A"
          strokeWidth="1.25"
          strokeLinejoin="round"
          fill="rgba(214, 183, 122, 0.16)"
        />
        {showLegendPills && (
          <text
            x="0"
            y="29"
            textAnchor="middle"
            fill="#D6B77A"
            fillOpacity="0.88"
            fontSize="9.5"
            fontWeight="600"
            letterSpacing="0.1em"
            fontFamily="Be Vietnam Pro, sans-serif"
          >
            NĂNG LƯỢNG
          </text>
        )}
      </g>

      {/* 2. PROTEIN (Bottom-Left on primary -18° orbit) */}
      <g transform="translate(88 296)">
        <circle cx="0" cy="0" r="22" fill="url(#cvHO-white-glow)" />
        <circle cx="0" cy="0" r="15" fill="#0E0E0E" stroke="#FFFFFF" strokeOpacity="0.46" strokeWidth="1.15" />
        {/* Structured hexagon / Protein building-block glyph */}
        <path
          d="M0 -6.8 L5.9 -3.4 L5.9 3.4 L0 6.8 L-5.9 3.4 L-5.9 -3.4 Z"
          stroke="#FFFFFF"
          strokeOpacity="0.90"
          strokeWidth="1.2"
          fill="rgba(255,255,255,0.08)"
        />
        <circle cx="0" cy="0" r="1.8" fill="#FFFFFF" fillOpacity="0.85" />
        {showLegendPills && (
          <text
            x="0"
            y="28"
            textAnchor="middle"
            fill="#C8C8C8"
            fontSize="9.5"
            fontWeight="500"
            letterSpacing="0.1em"
            fontFamily="Be Vietnam Pro, sans-serif"
          >
            ĐẠM
          </text>
        )}
      </g>

      {/* 3. CARBOHYDRATE (Top-Left on secondary +24° orbit) */}
      <g transform="translate(114 134)">
        <circle cx="0" cy="0" r="20" fill="url(#cvHO-white-glow)" />
        <circle cx="0" cy="0" r="14.5" fill="#0E0E0E" stroke="#FFFFFF" strokeOpacity="0.38" strokeWidth="1.1" />
        {/* Botanical grain / Carb glyph */}
        <path
          d="M0 6.8 V-6.8 M0 -1.5 C-3.2 -2, -4.6 -4.2, -4.2 -6.2 C-2.2 -6, -0.4 -4.2, 0 -1.5 Z M0 2 C3.2 1.5, 4.6 -0.7, 4.2 -2.7 C2.2 -2.5, 0.4 -0.7, 0 2 Z"
          stroke="#FFFFFF"
          strokeOpacity="0.88"
          strokeWidth="1.15"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        {showLegendPills && (
          <text
            x="0"
            y="27"
            textAnchor="middle"
            fill="#B8B8B8"
            fontSize="9.5"
            fontWeight="500"
            letterSpacing="0.1em"
            fontFamily="Be Vietnam Pro, sans-serif"
          >
            TINH BỘT
          </text>
        )}
      </g>

      {/* 4. FAT / LIPID (Bottom-Right on secondary +24° orbit) */}
      <g transform="translate(446 308)">
        <circle cx="0" cy="0" r="20" fill="url(#cvHO-white-glow)" />
        <circle cx="0" cy="0" r="14.5" fill="#0E0E0E" stroke="#FFFFFF" strokeOpacity="0.38" strokeWidth="1.1" />
        {/* Balanced lipid droplet glyph */}
        <path
          d="M0 -6.8 C3.6 -1.6, 5.2 1, 5.2 2.8 C5.2 5.4, 2.9 7.2, 0 7.2 C-2.9 7.2, -5.2 5.4, -5.2 2.8 C-5.2 1, -3.6 -1.6, 0 -6.8 Z"
          stroke="#FFFFFF"
          strokeOpacity="0.88"
          strokeWidth="1.15"
          fill="rgba(255,255,255,0.08)"
        />
        {showLegendPills && (
          <text
            x="0"
            y="27"
            textAnchor="middle"
            fill="#B8B8B8"
            fontSize="9.5"
            fontWeight="500"
            letterSpacing="0.1em"
            fontFamily="Be Vietnam Pro, sans-serif"
          >
            CHẤT BÉO
          </text>
        )}
      </g>
    </svg>
  );
}
