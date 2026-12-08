import React from 'react';
import { motion } from 'motion/react';

/**
 * Symmetrical botanical floral & olive garland curving along arched card edges.
 */
export const BotanicalGarland: React.FC<{
  variant?: 'top' | 'bottom';
  className?: string;
}> = ({ variant = 'top', className = '' }) => {
  const isBottom = variant === 'bottom';
  return (
    <svg
      viewBox="0 0 600 170"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      className={`w-full max-w-[540px] mx-auto select-none ${
        isBottom ? 'scale-y-[-1]' : ''
      } ${className}`}
    >
      <g stroke="#4A5438" strokeLinecap="round" strokeLinejoin="round">
        {/* Left & Right mirrored stems */}
        {[1, -1].map((dir) => (
          <g
            key={dir}
            transform={dir === -1 ? 'translate(600, 0) scale(-1, 1)' : undefined}
          >
            {/* Main sweeping arch vine */}
            <path
              d="M 285 26 C 235 16, 175 28, 125 68 C 82 102, 54 132, 34 156"
              strokeWidth="1.4"
            />
            <path
              d="M 272 28 C 228 34, 185 52, 148 86"
              strokeWidth="1.1"
            />
            <path
              d="M 192 38 C 155 44, 118 70, 88 106"
              strokeWidth="1"
            />

            {/* Delicate olive & lily leaves along outer arch */}
            <path d="M 255 24 C 248 11, 232 9, 224 19 C 234 25, 246 27, 255 24 Z" fill="#4A5438" fillOpacity="0.14" strokeWidth="1.1" />
            <path d="M 235 28 C 238 41, 226 49, 215 43 C 221 34, 227 29, 235 28 Z" fill="#4A5438" fillOpacity="0.1" strokeWidth="1.1" />
            <path d="M 206 31 C 197 17, 180 17, 173 29 C 185 34, 196 34, 206 31 Z" fill="#4A5438" fillOpacity="0.14" strokeWidth="1.1" />
            <path d="M 178 44 C 181 59, 168 69, 155 62 C 162 52, 169 47, 178 44 Z" fill="#4A5438" fillOpacity="0.1" strokeWidth="1.1" />
            <path d="M 152 54 C 138 43, 121 48, 116 61 C 129 63, 142 60, 152 54 Z" fill="#4A5438" fillOpacity="0.14" strokeWidth="1.1" />
            <path d="M 128 73 C 133 88, 121 100, 108 94 C 113 83, 120 77, 128 73 Z" fill="#4A5438" fillOpacity="0.1" strokeWidth="1.1" />
            <path d="M 106 88 C 90 80, 73 87, 70 101 C 84 101, 96 96, 106 88 Z" fill="#4A5438" fillOpacity="0.14" strokeWidth="1.1" />
            <path d="M 86 108 C 92 123, 81 137, 68 131 C 72 119, 78 113, 86 108 Z" fill="#4A5438" fillOpacity="0.1" strokeWidth="1.1" />
            <path d="M 66 126 C 50 121, 35 129, 34 143 C 47 141, 57 135, 66 126 Z" fill="#4A5438" fillOpacity="0.14" strokeWidth="1.1" />

            {/* Hanging bellflower / lily-of-the-valley blossoms */}
            <g strokeWidth="1.1">
              {/* Blossom cluster 1 */}
              <path d="M 244 26 Q 246 40 240 48" />
              <path
                d="M 236 48 C 236 42, 244 42, 244 48 L 246 57 C 242 55, 238 55, 234 57 Z"
                fill="#F2EFE6"
              />
              {/* Blossom cluster 2 */}
              <path d="M 190 42 Q 192 58 184 68" />
              <path
                d="M 178 68 C 178 61, 189 61, 189 68 L 191 79 C 186 76, 181 76, 176 79 Z"
                fill="#F2EFE6"
              />
              <circle cx="183.5" cy="77" r="1.3" fill="#4A5438" />
              {/* Blossom cluster 3 */}
              <path d="M 135 66 Q 139 83 130 94" />
              <path
                d="M 124 94 C 124 87, 135 87, 135 94 L 137 104 C 132 101, 127 101, 122 104 Z"
                fill="#F2EFE6"
              />
              {/* Blossom cluster 4 */}
              <path d="M 92 98 Q 95 113 87 123" />
              <path
                d="M 81 123 C 81 117, 91 117, 91 123 L 93 132 C 88 129, 84 129, 79 132 Z"
                fill="#F2EFE6"
              />
              {/* Small buds near center */}
              <ellipse cx="278" cy="24" rx="4.2" ry="2.6" transform="rotate(-15 278 24)" fill="#F2EFE6" />
              <ellipse cx="266" cy="34" rx="3.4" ry="2.2" transform="rotate(20 266 34)" fill="#4A5438" fillOpacity="0.2" />
            </g>

            {/* Open 5-petal rosehip flower accent */}
            <g transform="translate(158, 40) rotate(-18)" strokeWidth="1.05">
              <circle cx="0" cy="-7" r="4.5" fill="#F2EFE6" />
              <circle cx="6.5" cy="-2" r="4.5" fill="#F2EFE6" />
              <circle cx="4" cy="5.5" r="4.5" fill="#F2EFE6" />
              <circle cx="-4" cy="5.5" r="4.5" fill="#F2EFE6" />
              <circle cx="-6.5" cy="-2" r="4.5" fill="#F2EFE6" />
              <circle cx="0" cy="0" r="2.6" fill="#4A5438" fillOpacity="0.35" />
            </g>

            <g transform="translate(96, 82) rotate(-32)" strokeWidth="1.05">
              <circle cx="0" cy="-6" r="3.8" fill="#F2EFE6" />
              <circle cx="5.5" cy="-1.5" r="3.8" fill="#F2EFE6" />
              <circle cx="3.5" cy="4.8" r="3.8" fill="#F2EFE6" />
              <circle cx="-3.5" cy="4.8" r="3.8" fill="#F2EFE6" />
              <circle cx="-5.5" cy="-1.5" r="3.8" fill="#F2EFE6" />
              <circle cx="0" cy="0" r="2.2" fill="#4A5438" fillOpacity="0.35" />
            </g>
          </g>
        ))}

        {/* Center tie bow / knot */}
        <circle cx="300" cy="24" r="3.2" fill="#4A5438" fillOpacity="0.22" strokeWidth="1.2" />
        <path d="M 294 24 Q 300 18 306 24 Q 300 30 294 24 Z" fill="#F2EFE6" strokeWidth="1.1" />
      </g>
    </svg>
  );
};

/**
 * Centered delicate olive-leaf divider.
 */
export const LeafDivider: React.FC<{ darkBg?: boolean; className?: string }> = ({
  darkBg = false,
  className = '',
}) => {
  const stroke = darkBg ? '#E6E1D3' : '#4A5438';
  return (
    <svg
      viewBox="0 0 180 24"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      className={`w-36 h-6 mx-auto ${className}`}
    >
      <line x1="12" y1="12" x2="68" y2="12" stroke={stroke} strokeOpacity="0.45" strokeWidth="0.9" />
      <line x1="112" y1="12" x2="168" y2="12" stroke={stroke} strokeOpacity="0.45" strokeWidth="0.9" />
      <path
        d="M 90 12 C 84 6, 76 7, 74 12 C 76 17, 84 18, 90 12 Z"
        stroke={stroke}
        strokeWidth="1.1"
        fill={stroke}
        fillOpacity="0.16"
      />
      <path
        d="M 90 12 C 96 6, 104 7, 106 12 C 104 17, 96 18, 90 12 Z"
        stroke={stroke}
        strokeWidth="1.1"
        fill={stroke}
        fillOpacity="0.16"
      />
      <circle cx="90" cy="12" r="2" fill={stroke} />
    </svg>
  );
};

/**
 * Hero Centerpiece: Ornate white/ivory baroque & floral oval crest frame
 * over the classical garden backdrop with intertwined R & F monogram initials.
 */
export const BaroqueMonogramCrest: React.FC<{
  coupleNames: string;
  dateLabel: string;
  animateIn?: boolean;
  onCrestClick?: () => void;
}> = ({ coupleNames, dateLabel, animateIn = true, onCrestClick }) => {
  return (
    <motion.div
      animate={animateIn ? { y: [0, -4, 0] } : { y: 0 }}
      transition={{ duration: 7, repeat: Infinity, ease: 'easeInOut' }}
      className="relative w-full max-w-[360px] sm:max-w-[420px] mx-auto select-none"
    >
      {/* Soft radial shadow behind the crest so white filigree pops against the floral painting */}
      <div
        className="absolute inset-4 rounded-[50%] bg-[#181E10]/45 blur-2xl pointer-events-none"
        aria-hidden="true"
      />

      <button
        type="button"
        onClick={onCrestClick}
        aria-label="Ir para a mensagem do convite"
        className="group relative w-full block cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#FAF8F3]/80 rounded-[50%]"
      >
        <svg
          viewBox="0 0 420 520"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="w-full h-auto drop-shadow-[0_10px_28px_rgba(12,16,8,0.55)] transition-transform duration-500 group-hover:scale-[1.018]"
        >
          <defs>
            <radialGradient id="crestInnerTint" cx="50%" cy="48%" r="54%">
              <stop offset="0%" stopColor="#1B2212" stopOpacity="0.48" />
              <stop offset="72%" stopColor="#242C19" stopOpacity="0.26" />
              <stop offset="100%" stopColor="#242C19" stopOpacity="0" />
            </radialGradient>
            <linearGradient id="ivoryFiligree" x1="80" y1="30" x2="340" y2="490" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#FFFFFF" />
              <stop offset="50%" stopColor="#F5F2EA" />
              <stop offset="100%" stopColor="#E6E0D0" />
            </linearGradient>
          </defs>

          {/* Subtle translucent vignette inside oval for crisp legibility */}
          <ellipse cx="210" cy="260" rx="146" ry="198" fill="url(#crestInnerTint)" />

          {/* Double Classical Oval Rings with gentle trace-in */}
          <motion.ellipse
            cx="210"
            cy="260"
            rx="154"
            ry="206"
            stroke="url(#ivoryFiligree)"
            strokeWidth="2"
            strokeOpacity="0.92"
            initial={{ pathLength: 0 }}
            animate={{ pathLength: animateIn ? 1 : 0 }}
            transition={{ duration: 1.5, ease: [0.22, 1, 0.36, 1] }}
          />
          <motion.ellipse
            cx="210"
            cy="260"
            rx="142"
            ry="194"
            stroke="url(#ivoryFiligree)"
            strokeWidth="1.2"
            strokeOpacity="0.72"
            initial={{ pathLength: 0 }}
            animate={{ pathLength: animateIn ? 1 : 0 }}
            transition={{ duration: 1.6, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
          />

          {/* Top & Bottom Symmetrical Baroque Acanthus & Fleur-de-lis Crowns */}
          {[0, 1].map((flip) => (
            <g
              key={flip}
              transform={flip === 1 ? 'translate(0, 520) scale(1, -1)' : undefined}
              stroke="url(#ivoryFiligree)"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              {/* Central Fleur-de-lis Finial */}
              <path
                d="M 210 18 C 202 28, 200 40, 210 49 C 220 40, 218 28, 210 18 Z"
                fill="#FAF8F3"
                fillOpacity="0.88"
                strokeWidth="1.4"
              />
              <path
                d="M 196 34 C 192 26, 198 22, 205 32 M 224 34 C 228 26, 222 22, 215 32"
                fill="#FAF8F3"
                fillOpacity="0.55"
                strokeWidth="1.2"
              />

              {/* Left & Right Baroque Scrollwork & Leaves along Upper/Lower Arch */}
              {[-1, 1].map((dir) => (
                <g
                  key={dir}
                  transform={dir === -1 ? 'translate(420, 0) scale(-1, 1)' : undefined}
                >
                  {/* Main curling acanthus scroll */}
                  <path
                    d="M 210 49 C 234 34, 268 38, 282 58 C 292 72, 276 86, 264 78 C 254 72, 260 58, 270 60"
                    strokeWidth="2.1"
                  />
                  <path
                    d="M 252 54 C 282 54, 316 74, 336 106 C 348 126, 332 142, 320 132 C 312 125, 318 112, 326 116"
                    strokeWidth="1.8"
                  />
                  <path
                    d="M 332 114 C 356 138, 370 174, 372 212"
                    strokeWidth="1.6"
                  />
                  {/* Sculpted white leaves & buds */}
                  <path
                    d="M 232 39 C 242 26, 258 28, 260 39 C 250 45, 240 45, 232 39 Z"
                    fill="#FAF8F3"
                    fillOpacity="0.85"
                    strokeWidth="1.1"
                  />
                  <path
                    d="M 294 64 C 308 54, 324 62, 322 74 C 310 77, 300 72, 294 64 Z"
                    fill="#FAF8F3"
                    fillOpacity="0.82"
                    strokeWidth="1.1"
                  />
                  <path
                    d="M 340 138 C 356 130, 368 142, 362 154 C 352 154, 344 147, 340 138 Z"
                    fill="#FAF8F3"
                    fillOpacity="0.8"
                    strokeWidth="1.1"
                  />
                  <path
                    d="M 358 176 C 372 172, 382 184, 374 196 C 365 194, 360 186, 358 176 Z"
                    fill="#FAF8F3"
                    fillOpacity="0.78"
                    strokeWidth="1.1"
                  />
                  <circle cx="288" cy="48" r="2.6" fill="#FAF8F3" />
                  <circle cx="348" cy="116" r="2.4" fill="#FAF8F3" />
                </g>
              ))}
            </g>
          ))}

          {/* Left & Right Side 5-Petal Floral Medallions (like Reference Images 2 & 3) */}
          {[56, 364].map((cx, idx) => (
            <g
              key={cx}
              transform={`translate(${cx}, 260) rotate(${idx === 0 ? -12 : 12})`}
              stroke="url(#ivoryFiligree)"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              {/* Flanking leaves above & below flower */}
              <path
                d="M 0 -22 C -12 -34, -4 -48, 8 -40 C 10 -30, 6 -24, 0 -22 Z"
                fill="#FAF8F3"
                fillOpacity="0.82"
                strokeWidth="1.2"
              />
              <path
                d="M 0 22 C -12 34, -4 48, 8 40 C 10 30, 6 24, 0 22 Z"
                fill="#FAF8F3"
                fillOpacity="0.82"
                strokeWidth="1.2"
              />
              {/* 5-petal rosette blossom */}
              {[0, 72, 144, 216, 288].map((deg) => (
                <ellipse
                  key={deg}
                  cx="0"
                  cy="-11"
                  rx="6.2"
                  ry="9.5"
                  transform={`rotate(${deg})`}
                  fill="#FAF8F3"
                  fillOpacity="0.92"
                  stroke="#4A5438"
                  strokeOpacity="0.35"
                  strokeWidth="1"
                />
              ))}
              <circle cx="0" cy="0" r="4.8" fill="#5D6948" stroke="#FAF8F3" strokeWidth="1.4" />
              {/* Smaller side bud */}
              <circle
                cx={idx === 0 ? -12 : 12}
                cy="-22"
                r="4.2"
                fill="#FAF8F3"
                fillOpacity="0.85"
                strokeWidth="1"
              />
            </g>
          ))}
        </svg>

        {/* Live Editorial & Intertwined Script Typography Inside the Baroque Oval */}
        <div className="absolute inset-0 flex flex-col items-center justify-center text-center px-12 py-14 pointer-events-none">
          <span className="font-editorial text-[11px] sm:text-xs uppercase tracking-[0.28em] text-[#EFECE2]/90">
            Wedding Day
          </span>

          {/* Sweeping Intertwined Initials R & F */}
          <div className="relative my-3 sm:my-4 flex items-center justify-center w-44 h-36 sm:w-52 sm:h-40">
            <span
              className="font-script text-[6.75rem] sm:text-[8rem] leading-none text-[#FAF8F3] drop-shadow-[0_4px_16px_rgba(12,16,8,0.72)] -translate-x-2.5 -translate-y-3 select-none"
            >
              R
            </span>
            <span
              className="font-script text-[6.75rem] sm:text-[8rem] leading-none text-[#F2EFE6]/95 drop-shadow-[0_4px_16px_rgba(12,16,8,0.72)] translate-x-2.5 translate-y-4 select-none"
            >
              F
            </span>
          </div>

          <span className="mt-1 font-script text-3xl sm:text-[2.2rem] text-[#FAF8F3] drop-shadow-sm">
            {coupleNames}
          </span>
          <span className="mt-1.5 font-editorial text-[11px] sm:text-xs tracking-[0.26em] uppercase text-[#E6E1D3] tabular-nums">
            {dateLabel}
          </span>
        </div>
      </button>
    </motion.div>
  );
};

/**
 * Architectural fine-line engraving of the Classical Estate / Palacete
 * rendered in cream ink over the deep olive green background.
 */
export const ManorArchitecturalIllustration: React.FC<{ className?: string }> = ({
  className = '',
}) => (
  <svg
    viewBox="0 0 760 270"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    aria-label="Ilustração arquitetônica do Palacete Jardim das Acácias"
    className={`w-full max-w-[680px] mx-auto select-none ${className}`}
  >
    <g stroke="#E6E1D3" strokeWidth="1.05" strokeLinecap="round" strokeLinejoin="round">
      {/* Ground horizon & pathways */}
      <line x1="25" y1="226" x2="735" y2="226" strokeOpacity="0.65" />
      <path d="M 180 226 Q 380 246 580 226" strokeOpacity="0.55" />
      <path d="M 240 232 Q 380 264 520 232" strokeOpacity="0.45" />

      {/* Central Classical Pavilion */}
      {/* Main Roof & Balustrade */}
      <rect x="240" y="96" width="280" height="130" fill="#4A5438" fillOpacity="0.4" />
      <line x1="234" y1="96" x2="526" y2="96" strokeWidth="1.4" />
      <line x1="236" y1="104" x2="524" y2="104" strokeOpacity="0.7" />

      {/* Classical Pediment & Arch Signboard */}
      <path d="M 315 96 L 380 62 L 445 96 Z" fill="#4A5438" />
      <path d="M 326 96 L 380 69 L 434 96" strokeOpacity="0.7" />
      <ellipse cx="380" cy="116" rx="34" ry="12" fill="#4A5438" />
      <text
        x="380"
        y="120"
        textAnchor="middle"
        fill="#E6E1D3"
        stroke="none"
        fontFamily="Cormorant Garamond, Georgia, serif"
        fontSize="10"
        letterSpacing="1.6"
      >
        ACÁCIAS
      </text>

      {/* Upper roof ornamental crest */}
      <text
        x="380"
        y="52"
        textAnchor="middle"
        fill="#E6E1D3"
        stroke="none"
        fontFamily="Cormorant Garamond, Georgia, serif"
        fontSize="11"
        letterSpacing="3"
      >
        PALACETE DO JARDIM
      </text>

      {/* Columns & Arched Windows - Center Wing */}
      {[258, 294, 330, 430, 466, 502].map((x) => (
        <g key={x}>
          <line x1={x} y1="104" x2={x} y2="226" strokeOpacity="0.8" />
          <line x1={x - 3} y1="104" x2={x + 3} y2="104" />
          <line x1={x - 3} y1="226" x2={x + 3} y2="226" />
        </g>
      ))}

      {/* Arched Tall Windows Center */}
      {[276, 312, 448, 484].map((cx) => (
        <g key={cx}>
          <path d={`M ${cx - 10} 214 L ${cx - 10} 140 A 10 10 0 0 1 ${cx + 10} 140 L ${cx + 10} 214`} />
          <line x1={cx} y1="130" x2={cx} y2="214" strokeOpacity="0.5" />
          <line x1={cx - 10} y1="168" x2={cx + 10} y2="168" strokeOpacity="0.5" />
        </g>
      ))}

      {/* Grand Center Entrance Arch */}
      <path d="M 352 226 L 352 162 A 28 28 0 0 1 408 162 L 408 226" strokeWidth="1.3" />
      <path d="M 360 226 L 360 166 A 20 20 0 0 1 400 166 L 400 226" strokeOpacity="0.7" />
      <line x1="380" y1="146" x2="380" y2="226" strokeOpacity="0.6" />

      {/* Left & Right Wings */}
      {[120, 520].map((wx, idx) => (
        <g key={idx}>
          <rect x={wx} y="128" width="120" height="98" />
          <line x1={wx - 4} y1="128" x2={wx + 124} y2="128" strokeWidth="1.2" />
          {/* Parapet balusters */}
          <line x1={wx} y1="118" x2={wx + 120} y2="118" strokeOpacity="0.7" />
          {[12, 30, 48, 66, 84, 102].map((dx) => (
            <line key={dx} x1={wx + dx} y1="118" x2={wx + dx} y2="128" strokeOpacity="0.55" />
          ))}
          {/* 3 Wing Arches */}
          {[24, 60, 96].map((ax) => (
            <g key={ax}>
              <path
                d={`M ${wx + ax - 11} 216 L ${wx + ax - 11} 156 A 11 11 0 0 1 ${wx + ax + 11} 156 L ${wx + ax + 11} 216`}
              />
              <line x1={wx + ax} y1="145" x2={wx + ax} y2="216" strokeOpacity="0.45" />
            </g>
          ))}
        </g>
      ))}

      {/* Flanking Garden Trees & Cypress Silhouettes */}
      <g strokeOpacity="0.75">
        {/* Left trees */}
        <path d="M 88 226 L 88 166" />
        <path d="M 60 172 C 42 152, 48 118, 72 112 C 74 90, 104 88, 114 108 C 134 114, 134 152, 114 170 Z" />
        <path d="M 42 226 L 42 184" />
        <path d="M 24 190 C 14 174, 22 146, 44 146 C 58 146, 68 174, 58 190 Z" />

        {/* Right trees */}
        <path d="M 672 226 L 672 166" />
        <path d="M 644 172 C 626 152, 632 118, 656 112 C 658 90, 688 88, 698 108 C 718 114, 718 152, 698 170 Z" />
        <path d="M 718 226 L 718 184" />
        <path d="M 700 190 C 690 174, 698 146, 720 146 C 734 146, 744 174, 734 190 Z" />
      </g>

      {/* Garden Courtyard Fountain in Foreground */}
      <g transform="translate(380, 232)">
        <ellipse cx="0" cy="6" rx="46" ry="8" fill="#4A5438" />
        <ellipse cx="0" cy="4" rx="38" ry="5.5" />
        <path d="M -14 -8 L 14 -8 L 8 4 L -8 4 Z" fill="#4A5438" />
        <line x1="0" y1="-8" x2="0" y2="-22" />
        <motion.path
          d="M 0 -22 C -12 -20, -18 -10, -22 -2"
          strokeDasharray="2 2"
          animate={{ strokeOpacity: [0.35, 0.85, 0.35] }}
          transition={{ duration: 2.8, repeat: Infinity, ease: 'easeInOut' }}
        />
        <motion.path
          d="M 0 -22 C 12 -20, 18 -10, 22 -2"
          strokeDasharray="2 2"
          animate={{ strokeOpacity: [0.35, 0.85, 0.35] }}
          transition={{ duration: 2.8, delay: 0.4, repeat: Infinity, ease: 'easeInOut' }}
        />
      </g>
    </g>
  </svg>
);

/**
 * 4 Fine-Line Vignettes for the Wedding Timeline ("Programação")
 */
export const ReceptionIllustration: React.FC = () => (
  <svg viewBox="0 0 120 72" fill="none" className="w-24 h-14 mx-auto" aria-hidden="true">
    <g stroke="#4A5438" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round">
      {/* Three stylized silhouettes clinking glasses */}
      <circle cx="34" cy="18" r="5.5" />
      <path d="M 24 56 L 26 32 C 26 27, 42 27, 42 32 L 44 56" />
      <circle cx="60" cy="15" r="5.8" />
      <path d="M 49 56 L 51 29 C 51 24, 69 24, 69 29 L 71 56" />
      <circle cx="86" cy="18" r="5.5" />
      <path d="M 76 56 L 78 32 C 78 27, 94 27, 94 32 L 96 56" />
      {/* Raised champagne flutes */}
      <path d="M 45 27 L 48 18 L 52 18 L 50 27" strokeWidth="1" />
      <path d="M 74 27 L 70 18 L 74 18 L 76 27" strokeWidth="1" />
      <line x1="16" y1="56" x2="104" y2="56" strokeOpacity="0.5" />
    </g>
  </svg>
);

export const CeremonyRingsIllustration: React.FC = () => (
  <svg viewBox="0 0 120 72" fill="none" className="w-24 h-14 mx-auto" aria-hidden="true">
    <g stroke="#4A5438" strokeWidth="1.25" strokeLinecap="round" strokeLinejoin="round">
      {/* Floral & foliage base */}
      <path d="M 24 46 Q 60 56 96 46" strokeOpacity="0.65" />
      <path d="M 32 46 C 24 38, 18 42, 22 49" fill="#4A5438" fillOpacity="0.12" />
      <path d="M 88 46 C 96 38, 102 42, 98 49" fill="#4A5438" fillOpacity="0.12" />
      {/* Intertwined wedding bands */}
      <circle cx="51" cy="34" r="14" />
      <circle cx="51" cy="34" r="10.5" strokeOpacity="0.5" />
      <circle cx="69" cy="34" r="14" />
      <circle cx="69" cy="34" r="10.5" strokeOpacity="0.5" />
      {/* Diamond sparkle on ring */}
      <path d="M 69 17 L 72 20 L 69 23 L 66 20 Z" fill="#F2EFE6" />
      <line x1="69" y1="11" x2="69" y2="14" strokeWidth="1" />
      <line x1="63" y1="14" x2="65" y2="16" strokeWidth="1" />
      <line x1="75" y1="14" x2="73" y2="16" strokeWidth="1" />
    </g>
  </svg>
);

export const WeddingCakeIllustration: React.FC = () => (
  <svg viewBox="0 0 120 78" fill="none" className="w-24 h-16 mx-auto" aria-hidden="true">
    <g stroke="#4A5438" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round">
      {/* Cake stand */}
      <ellipse cx="60" cy="64" rx="34" ry="4" />
      <path d="M 52 68 L 68 68 L 64 74 L 56 74 Z" />
      {/* Bottom tier */}
      <rect x="34" y="45" width="52" height="19" rx="2" fill="#F2EFE6" />
      <path d="M 34 51 Q 42 56 50 51 Q 58 56 66 51 Q 74 56 86 51" strokeOpacity="0.65" />
      {/* Middle tier */}
      <rect x="42" y="29" width="36" height="16" rx="2" fill="#F2EFE6" />
      <path d="M 42 35 Q 50 39 58 35 Q 66 39 78 35" strokeOpacity="0.65" />
      {/* Top tier */}
      <rect x="49" y="16" width="22" height="13" rx="2" fill="#F2EFE6" />
      {/* Topper blossom */}
      <circle cx="60" cy="11" r="3" fill="#4A5438" fillOpacity="0.2" />
      <circle cx="55" cy="13" r="2.2" fill="#F2EFE6" />
      <circle cx="65" cy="13" r="2.2" fill="#F2EFE6" />
    </g>
  </svg>
);

export const SparklersIllustration: React.FC = () => (
  <svg viewBox="0 0 120 72" fill="none" className="w-24 h-14 mx-auto" aria-hidden="true">
    <g stroke="#4A5438" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round">
      {/* Crossed champagne flutes */}
      <path d="M 42 18 L 54 18 L 51 34 C 50 38, 46 38, 45 34 Z" fill="#F2EFE6" />
      <line x1="48" y1="37" x2="46" y2="56" />
      <line x1="40" y1="56" x2="52" y2="56" />

      <path d="M 66 18 L 78 18 L 75 34 C 74 38, 70 38, 69 34 Z" fill="#F2EFE6" />
      <line x1="72" y1="37" x2="74" y2="56" />
      <line x1="68" y1="56" x2="80" y2="56" />

      {/* Celebration sparkles */}
      <path d="M 60 8 L 60 14 M 57 11 L 63 11" strokeWidth="1" />
      <path d="M 30 20 L 30 25 M 27.5 22.5 L 32.5 22.5" strokeWidth="1" />
      <path d="M 90 20 L 90 25 M 87.5 22.5 L 92.5 22.5" strokeWidth="1" />
      <circle cx="60" cy="24" r="1.2" fill="#4A5438" />
    </g>
  </svg>
);

/**
 * Corner botanical stems for the Dress Code dark-olive band.
 */
export const CornerBotanicalSprig: React.FC<{ side: 'left' | 'right' }> = ({ side }) => (
  <svg
    viewBox="0 0 160 180"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    aria-hidden="true"
    className={`w-28 sm:w-36 h-auto opacity-45 pointer-events-none select-none ${
      side === 'right' ? 'scale-x-[-1]' : ''
    }`}
  >
    <g stroke="#E6E1D3" strokeWidth="1.05" strokeLinecap="round" strokeLinejoin="round">
      <path d="M 10 175 C 32 135, 58 95, 118 35" />
      <path d="M 38 145 C 62 125, 92 108, 132 95" />
      <path d="M 64 90 C 52 72, 48 54, 52 38" />
      <ellipse cx="95" cy="58" rx="9" ry="4" transform="rotate(-35 95 58)" />
      <ellipse cx="78" cy="76" rx="9" ry="4" transform="rotate(-40 78 76)" />
      <ellipse cx="105" cy="105" rx="8" ry="3.5" transform="rotate(-15 105 105)" />
      <ellipse cx="52" cy="55" rx="7" ry="3.5" transform="rotate(-70 52 55)" />
      <circle cx="122" cy="32" r="3" />
      <circle cx="136" cy="94" r="2.5" />
    </g>
  </svg>
);
