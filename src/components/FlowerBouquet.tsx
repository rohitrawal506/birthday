import type { ReactNode } from 'react';
import { motion } from 'motion/react';

interface FlowerBouquetProps {
  /** 0 = soft pastel pre-watered state; 1 = vibrant fully bloomed state */
  bloomProgress?: number;
  /** Optional interactive elements tucked between the flower stems (Polaroids) */
  children?: ReactNode;
  className?: string;
}

export function FlowerBouquet({
  bloomProgress = 1,
  children,
  className = '',
}: FlowerBouquetProps) {
  const clamped = Math.min(1, Math.max(0, bloomProgress));
  const flowerScale = 0.94 + clamped * 0.08;
  const saturation = 0.8 + clamped * 0.25;
  const brightness = 0.96 + clamped * 0.06;

  return (
    <div
      className={`relative mx-auto w-full max-w-[340px] sm:max-w-[390px] select-none ${className}`}
    >
      {/* Ambient radial glow behind the bouquet */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-1/3 -translate-x-1/2 -translate-y-1/2 h-64 w-64 rounded-full bg-rose-200/50 blur-3xl transition-opacity duration-700"
        style={{ opacity: 0.35 + clamped * 0.55 }}
      />

      {/* Interactive tucked Polaroids overlay layer (Stage 4) */}
      {children}

      {/* Custom hand-crafted SVG Flower Bouquet */}
      <motion.svg
        viewBox="0 0 420 480"
        className="relative z-10 w-full h-auto drop-shadow-[0_14px_28px_rgba(159,18,57,0.12)]"
        style={{
          filter: `saturate(${saturation}) brightness(${brightness})`,
        }}
        animate={{ scale: flowerScale }}
        transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
        role="img"
        aria-label="A lush bouquet of pink roses, peonies, sunflower, lavender, and white blossoms wrapped in pastel pink paper with a satin bow"
      >
        <defs>
          <linearGradient id="wrapBack" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#f3d8e2" />
            <stop offset="100%" stopColor="#e2b9c8" />
          </linearGradient>
          <linearGradient id="wrapLeft" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#fae8ef" />
            <stop offset="60%" stopColor="#f1cedb" />
            <stop offset="100%" stopColor="#dfb0c2" />
          </linearGradient>
          <linearGradient id="wrapRight" x1="1" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#f7dce6" />
            <stop offset="55%" stopColor="#ecc2d2" />
            <stop offset="100%" stopColor="#d7a3b7" />
          </linearGradient>
          <linearGradient id="bowGrad" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#e55a84" />
            <stop offset="100%" stopColor="#be2b58" />
          </linearGradient>
          <radialGradient id="peonyGrad" cx="45%" cy="40%" r="55%">
            <stop offset="0%" stopColor="#fff1f5" />
            <stop offset="55%" stopColor="#fbcfe8" />
            <stop offset="100%" stopColor="#f472b6" />
          </radialGradient>
          <radialGradient id="roseGrad" cx="40%" cy="35%" r="60%">
            <stop offset="0%" stopColor="#fb7185" />
            <stop offset="55%" stopColor="#e11d48" />
            <stop offset="100%" stopColor="#9f1239" />
          </radialGradient>
        </defs>

        {/* Back wrapping paper */}
        <path
          d="M210 38 L368 175 L340 285 L80 285 L52 175 Z"
          fill="url(#wrapBack)"
          stroke="#e5c1cf"
          strokeWidth="2"
        />
        <path
          d="M210 46 L354 176 L210 265 L66 176 Z"
          fill="#fff5f8"
          opacity="0.72"
        />

        {/* Swaying tall greenery stems & ferns */}
        <g className="animate-sway">
          {/* Tall fern left */}
          <path
            d="M168 230 Q138 140 112 68"
            stroke="#4d7c4f"
            strokeWidth="3.5"
            fill="none"
            strokeLinecap="round"
          />
          {[0, 1, 2, 3, 4, 5, 6].map((i) => {
            const y = 185 - i * 18;
            const x = 152 - i * 6;
            return (
              <g key={`fl-${i}`} fill="#6b9e6e">
                <ellipse
                  cx={x - 10}
                  cy={y}
                  rx="11"
                  ry="4"
                  transform={`rotate(-25 ${x - 10} ${y})`}
                />
                <ellipse
                  cx={x + 10}
                  cy={y - 3}
                  rx="11"
                  ry="4"
                  transform={`rotate(22 ${x + 10} ${y - 3})`}
                />
              </g>
            );
          })}

          {/* Eucalyptus sprig far left */}
          <path
            d="M126 245 Q84 185 52 135"
            stroke="#659277"
            strokeWidth="2.8"
            fill="none"
            strokeLinecap="round"
          />
          {[0, 1, 2, 3, 4].map((i) => {
            const cx = 104 - i * 11;
            const cy = 212 - i * 17;
            return (
              <g key={`el-${i}`} fill="#8cb89f">
                <circle cx={cx - 8} cy={cy} r="7.5" />
                <circle cx={cx + 7} cy={cy - 6} r="7" />
              </g>
            );
          })}

          {/* Tall lavender / delphinium stalks */}
          <path
            d="M188 228 Q176 145 168 78"
            stroke="#6d8f66"
            strokeWidth="2.5"
            fill="none"
          />
          {[0, 1, 2, 3, 4, 5].map((i) => (
            <g key={`lav-${i}`}>
              <circle
                cx={176 - i * 1.5}
                cy={150 - i * 13}
                r="6.5"
                fill="#a78bfa"
              />
              <circle
                cx={169 - i * 1.5}
                cy={145 - i * 13}
                r="5"
                fill="#c4b5fd"
              />
            </g>
          ))}

          {/* Cherry blossom branch top-right */}
          <path
            d="M236 226 Q256 145 288 82"
            stroke="#7c5042"
            strokeWidth="3"
            fill="none"
            strokeLinecap="round"
          />
          {[
            { x: 256, y: 146 },
            { x: 274, y: 112 },
            { x: 242, y: 114 },
            { x: 288, y: 84 },
            { x: 270, y: 158 },
          ].map((b, i) => (
            <g key={`cb-${i}`} transform={`translate(${b.x}, ${b.y})`}>
              {[0, 72, 144, 216, 288].map((deg) => (
                <ellipse
                  key={deg}
                  cx="0"
                  cy="-6"
                  rx="4.2"
                  ry="6.5"
                  fill="#fbcfe8"
                  transform={`rotate(${deg})`}
                />
              ))}
              <circle cx="0" cy="0" r="2.6" fill="#f43f5e" />
            </g>
          ))}

          {/* Tall fern right */}
          <path
            d="M262 232 Q296 152 325 84"
            stroke="#4d7c4f"
            strokeWidth="3.2"
            fill="none"
            strokeLinecap="round"
          />
          {[0, 1, 2, 3, 4, 5].map((i) => {
            const y = 188 - i * 18;
            const x = 278 + i * 7.5;
            return (
              <g key={`fr-${i}`} fill="#6b9e6e">
                <ellipse
                  cx={x - 10}
                  cy={y - 2}
                  rx="10.5"
                  ry="3.8"
                  transform={`rotate(-20 ${x - 10} ${y - 2})`}
                />
                <ellipse
                  cx={x + 10}
                  cy={y}
                  rx="10.5"
                  ry="3.8"
                  transform={`rotate(26 ${x + 10} ${y})`}
                />
              </g>
            );
          })}

          {/* Olive / green side leaves left & right */}
          <path
            d="M112 248 Q64 214 34 180"
            stroke="#4d7c4f"
            strokeWidth="3"
            fill="none"
          />
          <ellipse cx="66" cy="212" rx="14" ry="5.5" transform="rotate(-32 66 212)" fill="#73a376" />
          <ellipse cx="48" cy="188" rx="13" ry="5" transform="rotate(-48 48 188)" fill="#5c8e60" />

          <path
            d="M312 246 Q354 206 384 168"
            stroke="#4d7c4f"
            strokeWidth="3"
            fill="none"
          />
          <ellipse cx="348" cy="212" rx="14" ry="5.5" transform="rotate(32 348 212)" fill="#73a376" />
          <ellipse cx="368" cy="184" rx="13" ry="5" transform="rotate(44 368 184)" fill="#5c8e60" />
        </g>

        {/* Pink Stargazer Lily (top center) */}
        <g transform="translate(208, 152)">
          {[0, 60, 120, 180, 240, 300].map((deg) => (
            <path
              key={deg}
              d="M0 0 C-10 -16 -9 -34 0 -42 C9 -34 10 -16 0 0 Z"
              fill="#f9a8d4"
              stroke="#f472b6"
              strokeWidth="1"
              transform={`rotate(${deg})`}
            />
          ))}
          <circle cx="0" cy="0" r="6" fill="#fef08a" />
          <circle cx="-4" cy="-9" r="1.6" fill="#be185d" />
          <circle cx="5" cy="-8" r="1.6" fill="#be185d" />
          <circle cx="2" cy="8" r="1.6" fill="#be185d" />
        </g>

        {/* Lavender-Blue Hydrangea Cluster (left) */}
        <g transform="translate(115, 212)">
          {[
            { x: -18, y: -12, c: '#a5b4fc' },
            { x: 0, y: -22, c: '#fbcfe8' },
            { x: 18, y: -14, c: '#93c5fd' },
            { x: -24, y: 6, c: '#c4b5fd' },
            { x: -5, y: 0, c: '#f9a8d4' },
            { x: 15, y: 4, c: '#a5b4fc' },
            { x: -12, y: 20, c: '#93c5fd' },
            { x: 8, y: 18, c: '#c4b5fd' },
          ].map((h, i) => (
            <g key={`hy-${i}`} transform={`translate(${h.x}, ${h.y})`}>
              <circle cx="-5" cy="0" r="6.5" fill={h.c} />
              <circle cx="5" cy="0" r="6.5" fill={h.c} />
              <circle cx="0" cy="-5" r="6.5" fill={h.c} />
              <circle cx="0" cy="5" r="6.5" fill={h.c} />
              <circle cx="0" cy="0" r="2.2" fill="#fffbeb" />
            </g>
          ))}
        </g>

        {/* Sunny Yellow Sunflower (right-center) */}
        <g transform="translate(274, 206)">
          {Array.from({ length: 16 }).map((_, i) => (
            <ellipse
              key={`sf-${i}`}
              cx="0"
              cy="-28"
              rx="6.2"
              ry="16"
              fill={i % 2 === 0 ? '#facc15' : '#eab308'}
              transform={`rotate(${i * 22.5})`}
            />
          ))}
          <circle cx="0" cy="0" r="18" fill="#5c3a21" />
          <circle cx="0" cy="0" r="13" fill="#784b2a" stroke="#92400e" strokeDasharray="2 3" strokeWidth="2" />
        </g>

        {/* Soft Pink Tulip (left-center) */}
        <g transform="translate(154, 212) rotate(-14)">
          <path d="M-18 10 C-22 -14 -8 -30 0 -32 C8 -30 22 -14 18 10 Z" fill="#f472b6" />
          <path d="M-10 12 C-12 -10 -4 -26 2 -30 C12 -22 14 -6 10 12 Z" fill="#f9a8d4" />
        </g>

        {/* Pink Orchid Sprig (far right) */}
        <g transform="translate(324, 180)">
          <circle cx="-8" cy="-5" r="9" fill="#f9a8d4" />
          <circle cx="8" cy="-5" r="9" fill="#f9a8d4" />
          <circle cx="0" cy="7" r="9" fill="#fbcfe8" />
          <circle cx="0" cy="0" r="4.5" fill="#db2777" />
        </g>

        {/* Lush Center Blush Peony */}
        <g transform="translate(212, 216)">
          <circle cx="-18" cy="-6" r="26" fill="#fbcfe8" />
          <circle cx="18" cy="-6" r="26" fill="#fbcfe8" />
          <circle cx="0" cy="-16" r="28" fill="#f9a8d4" />
          <circle cx="-12" cy="8" r="25" fill="url(#peonyGrad)" />
          <circle cx="14" cy="8" r="25" fill="url(#peonyGrad)" />
          <circle cx="0" cy="0" r="22" fill="#ffe4ef" />
          <path d="M-16 0 Q0 -18 16 0" stroke="#f9a8d4" strokeWidth="2.5" fill="none" />
          <path d="M-11 6 Q0 -8 11 6" stroke="#f472b6" strokeWidth="2" fill="none" />
        </g>

        {/* Soft Pink Side Rose (bottom right of blooms) */}
        <g transform="translate(316, 240)">
          <circle cx="0" cy="0" r="27" fill="#fbcfe8" />
          <circle cx="-4" cy="-3" r="20" fill="#f9a8d4" />
          <path d="M-12 -4 C-6 -14 10 -12 12 0 C14 12 -4 16 -12 8" stroke="#f472b6" strokeWidth="2.5" fill="none" />
          <circle cx="0" cy="0" r="7" fill="#f472b6" opacity="0.65" />
        </g>

        {/* Deep Crimson-Rose Garden Roses (front row) */}
        <g transform="translate(170, 255)">
          <circle cx="0" cy="0" r="28" fill="url(#roseGrad)" />
          <path d="M-16 -2 C-12 -18 14 -18 16 -2 C18 14 -14 16 -16 -2 Z" fill="#e11d48" />
          <path d="M-9 0 C-6 -10 8 -10 10 0 C10 8 -8 10 -9 0 Z" fill="#be123c" />
          <path d="M-5 -2 Q0 -7 5 -1" stroke="#fda4af" strokeWidth="2" fill="none" strokeLinecap="round" />
        </g>

        <g transform="translate(238, 255)">
          <circle cx="0" cy="0" r="28" fill="url(#roseGrad)" />
          <path d="M-16 -2 C-12 -18 14 -18 16 -2 C18 14 -14 16 -16 -2 Z" fill="#e11d48" />
          <path d="M-9 0 C-6 -10 8 -10 10 0 C10 8 -8 10 -9 0 Z" fill="#be123c" />
          <path d="M-5 -2 Q0 -7 5 -1" stroke="#fda4af" strokeWidth="2" fill="none" strokeLinecap="round" />
        </g>

        {/* Creamy White Center Rose */}
        <g transform="translate(205, 274)">
          <circle cx="0" cy="0" r="25" fill="#fff7f9" stroke="#f5c2d3" strokeWidth="1.8" />
          <circle cx="0" cy="-2" r="18" fill="#ffeaf0" stroke="#f7cedb" strokeWidth="1" />
          <path d="M-11 -2 C-8 -12 8 -12 11 -2 C12 8 -10 10 -11 -2 Z" fill="#ffd9e5" />
          <path d="M-6 -2 Q0 -7 6 -2" stroke="#ec9bb6" strokeWidth="2" fill="none" strokeLinecap="round" />
        </g>

        {/* Tissue paper edge */}
        <path
          d="M52 260 Q130 278 210 272 Q290 278 368 260 L355 292 L65 292 Z"
          fill="#ffffff"
          opacity="0.72"
        />

        {/* Front Left Wrapping Cone */}
        <path
          d="M42 260 L226 376 L204 446 L154 446 Z"
          fill="url(#wrapLeft)"
          stroke="#e8c3d1"
          strokeWidth="1.5"
        />
        {/* Crisp white folded lip left */}
        <path d="M42 260 L215 362 L212 370 L38 268 Z" fill="#ffffff" opacity="0.9" />

        {/* Front Right Wrapping Cone */}
        <path
          d="M378 260 L258 446 L204 446 L192 365 Z"
          fill="url(#wrapRight)"
          stroke="#e3b8c8"
          strokeWidth="1.5"
        />
        {/* Crisp white folded lip right */}
        <path d="M378 260 L204 366 L208 374 L382 268 Z" fill="#ffffff" opacity="0.88" />

        {/* Subtle stems peeking out bottom */}
        <path d="M202 444 L198 466 M210 444 L210 469 M218 444 L222 465" stroke="#5c8e60" strokeWidth="4" strokeLinecap="round" />

        {/* Satin Rose Bow */}
        <g transform="translate(210, 368)">
          {/* Ribbon tails */}
          <path d="M-8 6 L-36 74 L-20 68 L-10 78 L2 14 Z" fill="#c93663" />
          <path d="M8 6 L36 74 L20 68 L10 78 L-2 14 Z" fill="#db4471" />
          {/* Left bow loop */}
          <path
            d="M-6 -2 C-34 -30 -64 -18 -56 8 C-50 28 -18 22 -6 4 Z"
            fill="url(#bowGrad)"
            stroke="#b02550"
            strokeWidth="1.5"
          />
          <path d="M-12 0 C-30 -10 -44 -5 -42 5" stroke="#fda4af" strokeWidth="2" fill="none" opacity="0.55" />
          {/* Right bow loop */}
          <path
            d="M6 -2 C34 -30 64 -18 56 8 C50 28 18 22 6 4 Z"
            fill="url(#bowGrad)"
            stroke="#b02550"
            strokeWidth="1.5"
          />
          <path d="M12 0 C30 -10 44 -5 42 5" stroke="#fda4af" strokeWidth="2" fill="none" opacity="0.55" />
          {/* Center knot */}
          <rect x="-11" y="-10" width="22" height="20" rx="8" fill="#be2b58" stroke="#9f1239" strokeWidth="1.2" />

          {/* Hanging Stitched Pink Heart Tag */}
          <g transform="translate(0, 32)">
            <line x1="0" y1="-22" x2="0" y2="-8" stroke="#f9a8d4" strokeWidth="2" />
            <path
              d="M0 24 C-22 10 -24 -10 -10 -14 C-3 -16 0 -9 0 -9 C0 -9 3 -16 10 -14 C24 -10 22 10 0 24 Z"
              fill="#fbcfe8"
              stroke="#f472b6"
              strokeWidth="1.5"
              strokeDasharray="3 2"
            />
            <path
              d="M0 10 C-8 4 -9 -3 -4 -5 C-1 -6 0 -3 0 -3 C0 -3 1 -6 4 -5 C9 -3 8 4 0 10 Z"
              fill="#be123c"
            />
          </g>
        </g>

        {/* Cream Paper Note Tag: "Just for you, always" */}
        <g transform="translate(262, 376) rotate(-5)">
          <line x1="0" y1="10" x2="-22" y2="-10" stroke="#e5c1cf" strokeWidth="1.5" />
          <rect
            x="0"
            y="0"
            width="126"
            height="28"
            rx="6"
            fill="#fff9eb"
            stroke="#ebd8c3"
            strokeWidth="1.2"
          />
          <circle cx="10" cy="14" r="2.2" fill="#d4a373" />
          <text
            x="68"
            y="18"
            textAnchor="middle"
            fontFamily="Playfair Display, Georgia, serif"
            fontStyle="italic"
            fontSize="11.5"
            fill="#6b4438"
          >
            Just for you, always
          </text>
        </g>
      </motion.svg>
    </div>
  );
}
