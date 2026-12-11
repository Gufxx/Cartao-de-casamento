import React, { useState } from 'react';
import { motion } from 'motion/react';

const TOP_LEFT_ROSES_IMG = '/src/assets/images/roses_corner_topleft_1796957690913.jpg';
const BOTTOM_RIGHT_ROSES_IMG = '/src/assets/images/roses_corner_bottomright_1796957691623.jpg';

/**
 * Photorealistic botanical corner spray of creamy white garden roses, baby's breath,
 * and eucalyptus leaves modeled after the user's reference floral corners.
 */
export const WhiteRoseCornerSpray: React.FC<{
  position?: 'top-left' | 'bottom-right';
  className?: string;
}> = ({ position = 'top-left', className = '' }) => {
  const [imgError, setImgError] = useState(false);
  const isBottomRight = position === 'bottom-right';
  const src = isBottomRight ? BOTTOM_RIGHT_ROSES_IMG : TOP_LEFT_ROSES_IMG;

  if (!imgError) {
    return (
      <img
        src={src}
        alt=""
        aria-hidden="true"
        referrerPolicy="no-referrer"
        onError={() => setImgError(true)}
        className={`aspect-square object-cover pointer-events-none select-none ${
          isBottomRight ? 'floral-mask-br' : 'floral-mask-tl'
        } ${className}`}
      />
    );
  }

  return (
    <svg
      viewBox="0 0 320 320"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      className={`pointer-events-none select-none ${
        isBottomRight ? 'rotate-180' : ''
      } ${className}`}
    >
      <g stroke="#4E5B3A" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M 10 18 Q 130 16 240 12" />
        <path d="M 18 16 Q 16 142 14 235" />
        <circle cx="72" cy="72" r="34" fill="#FAF7F0" stroke="#DDD0B6" />
        <circle cx="130" cy="36" r="18" fill="#FAF7F0" stroke="#DDD0B6" />
        <circle cx="38" cy="126" r="18" fill="#FAF7F0" stroke="#DDD0B6" />
      </g>
    </svg>
  );
};

/**
 * Fine Antique-Gold Hairline Divider with Tiny Centered Heart (from the invitation card).
 */
export const GoldHeartDivider: React.FC<{ className?: string }> = ({ className = '' }) => (
  <svg
    viewBox="0 0 260 20"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    aria-hidden="true"
    className={`w-56 sm:w-64 h-5 mx-auto ${className}`}
  >
    <line x1="8" y1="10" x2="114" y2="10" stroke="#C1A266" strokeOpacity="0.65" strokeWidth="0.95" />
    <line x1="146" y1="10" x2="252" y2="10" stroke="#C1A266" strokeOpacity="0.65" strokeWidth="0.95" />
    <path
      d="M 130 15.2 C 127.6 13, 124.2 10.6, 124.2 8.1 C 124.2 6.4, 125.6 5.2, 127.2 5.2 C 128.4 5.2, 129.4 5.9, 130 6.8 C 130.6 5.9, 131.6 5.2, 132.8 5.2 C 134.4 5.2, 135.8 6.4, 135.8 8.1 C 135.8 10.6, 132.4 13, 130 15.2 Z"
      fill="#A8884B"
    />
  </svg>
);

/**
 * Delicate horizontal olive-leaf sprig accent matching the bottom-left motif of the card.
 */
export const OliveLeafSprig: React.FC<{ className?: string }> = ({ className = '' }) => (
  <svg
    viewBox="0 0 110 34"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    aria-hidden="true"
    className={`w-20 h-6 mx-auto ${className}`}
  >
    <g stroke="#434B2D" strokeLinecap="round" strokeLinejoin="round">
      <path d="M 10 20 Q 52 16 96 14" strokeWidth="1.15" />
      {[
        [24, 14, -32], [38, 12, -26], [54, 11, -22], [70, 10, -18], [86, 10, -14],
        [30, 24, 24], [46, 23, 22], [62, 22, 18], [78, 21, 14],
      ].map(([cx, cy, rot], idx) => (
        <ellipse
          key={idx}
          cx={cx}
          cy={cy}
          rx="6.2"
          ry="2.5"
          transform={`rotate(${rot} ${cx} ${cy})`}
          fill="#434B2D"
          fillOpacity="0.82"
          strokeWidth="0.6"
        />
      ))}
      <ellipse cx="98" cy="14" rx="5.5" ry="2.3" transform="rotate(-6 98 14)" fill="#434B2D" fillOpacity="0.88" />
    </g>
  </svg>
);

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
      <g stroke="#4E5B3A" strokeLinecap="round" strokeLinejoin="round">
        {[1, -1].map((dir) => (
          <g
            key={dir}
            transform={dir === -1 ? 'translate(600, 0) scale(-1, 1)' : undefined}
          >
            <path d="M 285 26 C 235 16, 175 28, 125 68 C 82 102, 54 132, 34 156" strokeWidth="1.3" />
            <path d="M 272 28 C 228 34, 185 52, 148 86" strokeWidth="1" />
            <path d="M 192 38 C 155 44, 118 70, 88 106" strokeWidth="0.95" />

            <path d="M 255 24 C 248 11, 232 9, 224 19 C 234 25, 246 27, 255 24 Z" fill="#5D6B47" fillOpacity="0.18" strokeWidth="1" />
            <path d="M 235 28 C 238 41, 226 49, 215 43 C 221 34, 227 29, 235 28 Z" fill="#5D6B47" fillOpacity="0.12" strokeWidth="1" />
            <path d="M 206 31 C 197 17, 180 17, 173 29 C 185 34, 196 34, 206 31 Z" fill="#5D6B47" fillOpacity="0.18" strokeWidth="1" />
            <path d="M 178 44 C 181 59, 168 69, 155 62 C 162 52, 169 47, 178 44 Z" fill="#5D6B47" fillOpacity="0.12" strokeWidth="1" />
            <path d="M 152 54 C 138 43, 121 48, 116 61 C 129 63, 142 60, 152 54 Z" fill="#5D6B47" fillOpacity="0.18" strokeWidth="1" />
            <path d="M 128 73 C 133 88, 121 100, 108 94 C 113 83, 120 77, 128 73 Z" fill="#5D6B47" fillOpacity="0.12" strokeWidth="1" />
            <path d="M 106 88 C 90 80, 73 87, 70 101 C 84 101, 96 96, 106 88 Z" fill="#5D6B47" fillOpacity="0.18" strokeWidth="1" />
            <path d="M 86 108 C 92 123, 81 137, 68 131 C 72 119, 78 113, 86 108 Z" fill="#5D6B47" fillOpacity="0.12" strokeWidth="1" />
            <path d="M 66 126 C 50 121, 35 129, 34 143 C 47 141, 57 135, 66 126 Z" fill="#5D6B47" fillOpacity="0.18" strokeWidth="1" />

            <g strokeWidth="1">
              <path d="M 244 26 Q 246 40 240 48" />
              <path d="M 236 48 C 236 42, 244 42, 244 48 L 246 57 C 242 55, 238 55, 234 57 Z" fill="#FAF7F0" />
              <path d="M 190 42 Q 192 58 184 68" />
              <path d="M 178 68 C 178 61, 189 61, 189 68 L 191 79 C 186 76, 181 76, 176 79 Z" fill="#FAF7F0" />
              <circle cx="183.5" cy="77" r="1.3" fill="#B99756" stroke="none" />
              <path d="M 135 66 Q 139 83 130 94" />
              <path d="M 124 94 C 124 87, 135 87, 135 94 L 137 104 C 132 101, 127 101, 122 104 Z" fill="#FAF7F0" />
              <path d="M 92 98 Q 95 113 87 123" />
              <path d="M 81 123 C 81 117, 91 117, 91 123 L 93 132 C 88 129, 84 129, 79 132 Z" fill="#FAF7F0" />
              <ellipse cx="278" cy="24" rx="4.2" ry="2.6" transform="rotate(-15 278 24)" fill="#FAF7F0" />
              <ellipse cx="266" cy="34" rx="3.4" ry="2.2" transform="rotate(20 266 34)" fill="#B99756" fillOpacity="0.28" />
            </g>

            {/* Open 5-petal white rose accent */}
            <g transform="translate(158, 40) rotate(-18)" strokeWidth="1">
              <circle cx="0" cy="-7" r="4.5" fill="#FAF7F0" />
              <circle cx="6.5" cy="-2" r="4.5" fill="#FAF7F0" />
              <circle cx="4" cy="5.5" r="4.5" fill="#FAF7F0" />
              <circle cx="-4" cy="5.5" r="4.5" fill="#FAF7F0" />
              <circle cx="-6.5" cy="-2" r="4.5" fill="#FAF7F0" />
              <circle cx="0" cy="0" r="2.6" fill="#C9A86A" fillOpacity="0.6" stroke="none" />
            </g>

            <g transform="translate(96, 82) rotate(-32)" strokeWidth="1">
              <circle cx="0" cy="-6" r="3.8" fill="#FAF7F0" />
              <circle cx="5.5" cy="-1.5" r="3.8" fill="#FAF7F0" />
              <circle cx="3.5" cy="4.8" r="3.8" fill="#FAF7F0" />
              <circle cx="-3.5" cy="4.8" r="3.8" fill="#FAF7F0" />
              <circle cx="-5.5" cy="-1.5" r="3.8" fill="#FAF7F0" />
              <circle cx="0" cy="0" r="2.2" fill="#C9A86A" fillOpacity="0.6" stroke="none" />
            </g>
          </g>
        ))}

        {/* Center tie accent */}
        <circle cx="300" cy="24" r="3.2" fill="#B99756" fillOpacity="0.45" stroke="#B99756" strokeWidth="1" />
        <path d="M 294 24 Q 300 18 306 24 Q 300 30 294 24 Z" fill="#FAF7F0" stroke="#B99756" strokeWidth="1" />
      </g>
    </svg>
  );
};

/**
 * Centered delicate olive-leaf & antique-gold divider.
 */
export const LeafDivider: React.FC<{ darkBg?: boolean; className?: string }> = ({
  darkBg = false,
  className = '',
}) => {
  const stroke = darkBg ? '#E8DEC8' : '#434B2D';
  const gold = '#B99756';
  return (
    <svg
      viewBox="0 0 180 24"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      className={`w-36 h-6 mx-auto ${className}`}
    >
      <line x1="12" y1="12" x2="68" y2="12" stroke={gold} strokeOpacity="0.55" strokeWidth="0.9" />
      <line x1="112" y1="12" x2="168" y2="12" stroke={gold} strokeOpacity="0.55" strokeWidth="0.9" />
      <path
        d="M 90 12 C 84 6, 76 7, 74 12 C 76 17, 84 18, 90 12 Z"
        stroke={stroke}
        strokeWidth="1.05"
        fill={stroke}
        fillOpacity="0.16"
      />
      <path
        d="M 90 12 C 96 6, 104 7, 106 12 C 104 17, 96 18, 90 12 Z"
        stroke={stroke}
        strokeWidth="1.05"
        fill={stroke}
        fillOpacity="0.16"
      />
      <circle cx="90" cy="12" r="2.2" fill={gold} />
    </svg>
  );
};

/**
 * Architectural fine-line engraving of the Sanctuary / Igreja Gideões da Fé
 * rendered in warm moss-olive & antique-gold ink over ivory parchment.
 */
export const ChurchSanctuaryIllustration: React.FC<{ className?: string }> = ({
  className = '',
}) => (
  <svg
    viewBox="0 0 720 250"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    aria-label="Ilustração arquitetônica da Igreja Gideões da Fé"
    className={`w-full max-w-[600px] mx-auto select-none ${className}`}
  >
    <g stroke="#434B2D" strokeWidth="1.1" strokeLinecap="round" strokeLinejoin="round">
      {/* Ground line & curved stone path */}
      <line x1="40" y1="212" x2="680" y2="212" strokeOpacity="0.55" />
      <path d="M 275 212 Q 360 232 445 212" stroke="#B99756" strokeOpacity="0.7" />
      <path d="M 305 218 Q 360 244 415 218" strokeOpacity="0.35" />

      {/* Flanking Side Nave Wings */}
      <rect x="170" y="132" width="110" height="80" fill="#FAF7F0" fillOpacity="0.7" />
      <rect x="440" y="132" width="110" height="80" fill="#FAF7F0" fillOpacity="0.7" />
      <path d="M 164 132 L 280 112" strokeWidth="1.2" />
      <path d="M 556 132 L 440 112" strokeWidth="1.2" />

      {/* Arched Side Windows */}
      {[196, 232, 488, 524].map((cx) => (
        <g key={cx}>
          <path d={`M ${cx - 9} 196 L ${cx - 9} 156 A 9 9 0 0 1 ${cx + 9} 156 L ${cx + 9} 196 Z`} fill="#EFE8D8" />
          <line x1={cx} y1="147" x2={cx} y2="196" strokeOpacity="0.45" />
          <line x1={cx - 9} y1="170" x2={cx + 9} y2="170" strokeOpacity="0.45" />
        </g>
      ))}

      {/* Central Sanctuary Nave & Bell Tower Spire */}
      <rect x="280" y="96" width="160" height="116" fill="#FAF7F0" />
      <path d="M 272 96 L 360 44 L 448 96 Z" fill="#F5EFE2" strokeWidth="1.25" />
      <path d="M 290 96 L 360 54 L 430 96" stroke="#B99756" strokeOpacity="0.75" />

      {/* Delicate Antique-Gold Cross at Roof Apex */}
      <g stroke="#B99756" strokeWidth="1.5">
        <line x1="360" y1="16" x2="360" y2="44" />
        <line x1="350" y1="26" x2="370" y2="26" />
      </g>

      {/* Circular Rose Window above Sanctuary Doors */}
      <circle cx="360" cy="112" r="15" fill="#EFE8D8" stroke="#B99756" strokeWidth="1.15" />
      <circle cx="360" cy="112" r="10.5" strokeOpacity="0.55" />
      <line x1="360" y1="97" x2="360" y2="127" strokeOpacity="0.45" />
      <line x1="345" y1="112" x2="375" y2="112" strokeOpacity="0.45" />

      {/* Grand Double-Arched Sanctuary Entrance */}
      <path d="M 332 212 L 332 162 A 28 28 0 0 1 388 162 L 388 212" fill="#EFE8D8" strokeWidth="1.25" />
      <path d="M 338 212 L 338 164 A 22 22 0 0 1 382 164 L 382 212" stroke="#B99756" strokeOpacity="0.8" />
      <line x1="360" y1="142" x2="360" y2="212" strokeOpacity="0.65" />

      {/* Steps Leading to Sanctuary */}
      <line x1="322" y1="212" x2="398" y2="212" strokeWidth="1.3" />
      <line x1="316" y1="217" x2="404" y2="217" strokeOpacity="0.7" />

      {/* Olive & Cypress Garden Foliage Flanking the Church */}
      <g stroke="#5D6B47" strokeOpacity="0.8">
        <path d="M 122 212 L 122 156" />
        <path d="M 98 166 C 84 146, 94 110, 122 104 C 148 110, 158 146, 144 166 Z" fill="#6E7B56" fillOpacity="0.14" />
        <path d="M 78 212 L 78 174" />
        <path d="M 62 182 C 54 166, 60 140, 78 140 C 96 140, 102 166, 94 182 Z" fill="#6E7B56" fillOpacity="0.1" />

        <path d="M 598 212 L 598 156" />
        <path d="M 576 166 C 562 146, 572 110, 598 104 C 626 110, 636 146, 622 166 Z" fill="#6E7B56" fillOpacity="0.14" />
        <path d="M 642 212 L 642 174" />
        <path d="M 626 182 C 618 166, 624 140, 642 140 C 660 140, 666 166, 658 182 Z" fill="#6E7B56" fillOpacity="0.1" />
      </g>

      {/* Subtle Ambient Gold Sparkles beside Spire */}
      <motion.g
        stroke="#B99756"
        strokeWidth="1"
        animate={{ opacity: [0.35, 0.9, 0.35] }}
        transition={{ duration: 3.4, repeat: Infinity, ease: 'easeInOut' }}
      >
        <path d="M 318 48 L 318 54 M 315 51 L 321 51" />
        <path d="M 402 48 L 402 54 M 399 51 L 405 51" />
      </motion.g>
    </g>
  </svg>
);

/**
 * 4 Fine-Line Vignettes for the Wedding Timeline ("Programação")
 */
export const ReceptionIllustration: React.FC = () => (
  <svg viewBox="0 0 120 72" fill="none" className="w-24 h-14 mx-auto" aria-hidden="true">
    <g stroke="#434B2D" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="34" cy="18" r="5.5" />
      <path d="M 24 56 L 26 32 C 26 27, 42 27, 42 32 L 44 56" />
      <circle cx="60" cy="15" r="5.8" />
      <path d="M 49 56 L 51 29 C 51 24, 69 24, 69 29 L 71 56" />
      <circle cx="86" cy="18" r="5.5" />
      <path d="M 76 56 L 78 32 C 78 27, 94 27, 94 32 L 96 56" />
      <path d="M 45 27 L 48 18 L 52 18 L 50 27" stroke="#B99756" strokeWidth="1.1" />
      <path d="M 74 27 L 70 18 L 74 18 L 76 27" stroke="#B99756" strokeWidth="1.1" />
      <line x1="16" y1="56" x2="104" y2="56" stroke="#B99756" strokeOpacity="0.6" />
    </g>
  </svg>
);

export const CeremonyRingsIllustration: React.FC = () => (
  <svg viewBox="0 0 120 72" fill="none" className="w-24 h-14 mx-auto" aria-hidden="true">
    <g stroke="#434B2D" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M 24 46 Q 60 56 96 46" strokeOpacity="0.6" />
      <path d="M 32 46 C 24 38, 18 42, 22 49" fill="#5D6B47" fillOpacity="0.16" />
      <path d="M 88 46 C 96 38, 102 42, 98 49" fill="#5D6B47" fillOpacity="0.16" />
      <circle cx="51" cy="34" r="14" stroke="#B99756" strokeWidth="1.35" />
      <circle cx="51" cy="34" r="10.5" stroke="#B99756" strokeOpacity="0.55" />
      <circle cx="69" cy="34" r="14" stroke="#B99756" strokeWidth="1.35" />
      <circle cx="69" cy="34" r="10.5" stroke="#B99756" strokeOpacity="0.55" />
      <path d="M 69 17 L 72 20 L 69 23 L 66 20 Z" fill="#FAF7F0" stroke="#B99756" />
      <line x1="69" y1="11" x2="69" y2="14" stroke="#B99756" strokeWidth="1" />
      <line x1="63" y1="14" x2="65" y2="16" stroke="#B99756" strokeWidth="1" />
      <line x1="75" y1="14" x2="73" y2="16" stroke="#B99756" strokeWidth="1" />
    </g>
  </svg>
);

export const WeddingCakeIllustration: React.FC = () => (
  <svg viewBox="0 0 120 78" fill="none" className="w-24 h-16 mx-auto" aria-hidden="true">
    <g stroke="#434B2D" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round">
      <ellipse cx="60" cy="64" rx="34" ry="4" stroke="#B99756" />
      <path d="M 52 68 L 68 68 L 64 74 L 56 74 Z" stroke="#B99756" />
      <rect x="34" y="45" width="52" height="19" rx="2" fill="#FAF7F0" />
      <path d="M 34 51 Q 42 56 50 51 Q 58 56 66 51 Q 74 56 86 51" stroke="#B99756" strokeOpacity="0.7" />
      <rect x="42" y="29" width="36" height="16" rx="2" fill="#FAF7F0" />
      <path d="M 42 35 Q 50 39 58 35 Q 66 39 78 35" stroke="#B99756" strokeOpacity="0.7" />
      <rect x="49" y="16" width="22" height="13" rx="2" fill="#FAF7F0" />
      <circle cx="60" cy="11" r="3" fill="#B99756" fillOpacity="0.35" stroke="#B99756" />
      <circle cx="55" cy="13" r="2.2" fill="#FAF7F0" />
      <circle cx="65" cy="13" r="2.2" fill="#FAF7F0" />
    </g>
  </svg>
);

export const SparklersIllustration: React.FC = () => (
  <svg viewBox="0 0 120 72" fill="none" className="w-24 h-14 mx-auto" aria-hidden="true">
    <g stroke="#434B2D" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M 42 18 L 54 18 L 51 34 C 50 38, 46 38, 45 34 Z" fill="#FAF7F0" />
      <line x1="48" y1="37" x2="46" y2="56" />
      <line x1="40" y1="56" x2="52" y2="56" />

      <path d="M 66 18 L 78 18 L 75 34 C 74 38, 70 38, 69 34 Z" fill="#FAF7F0" />
      <line x1="72" y1="37" x2="74" y2="56" />
      <line x1="68" y1="56" x2="80" y2="56" />

      <path d="M 60 8 L 60 14 M 57 11 L 63 11" stroke="#B99756" strokeWidth="1.1" />
      <path d="M 30 20 L 30 25 M 27.5 22.5 L 32.5 22.5" stroke="#B99756" strokeWidth="1.1" />
      <path d="M 90 20 L 90 25 M 87.5 22.5 L 92.5 22.5" stroke="#B99756" strokeWidth="1.1" />
      <circle cx="60" cy="24" r="1.4" fill="#B99756" stroke="none" />
    </g>
  </svg>
);
