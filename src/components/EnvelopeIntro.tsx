import React, { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { BotanicalGarland, LeafDivider } from './BotanicalIllustrations';

/**
 * Ornate baroque & botanical filigree crest frame in antique champagne gold for Stage 1.
 */
const FiligreeCrest: React.FC = () => (
  <svg
    viewBox="0 0 380 460"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    aria-hidden="true"
    className="w-full max-w-[310px] sm:max-w-[350px] mx-auto select-none drop-shadow-[0_4px_14px_rgba(18,22,12,0.45)]"
  >
    <defs>
      <linearGradient id="goldCreamInk" x1="60" y1="30" x2="320" y2="430" gradientUnits="userSpaceOnUse">
        <stop offset="0%" stopColor="#F8E9C4" />
        <stop offset="50%" stopColor="#DFC488" />
        <stop offset="100%" stopColor="#B89854" />
      </linearGradient>
    </defs>

    <g stroke="url(#goldCreamInk)" strokeLinecap="round" strokeLinejoin="round">
      <motion.path
        d="M 190 42 C 254 42, 308 86, 318 158 L 318 302 C 308 374, 254 418, 190 418 C 126 418, 72 374, 62 302 L 62 158 C 72 86, 126 42, 190 42 Z"
        strokeWidth="1.35"
        initial={{ pathLength: 0, opacity: 0 }}
        animate={{ pathLength: 1, opacity: 1 }}
        transition={{ duration: 1.65, ease: [0.16, 1, 0.3, 1] }}
      />
      <motion.path
        d="M 190 54 C 246 54, 294 94, 304 162 L 304 298 C 294 366, 246 406, 190 406 C 134 406, 86 366, 76 298 L 76 162 C 86 94, 134 54, 190 54 Z"
        strokeWidth="0.75"
        strokeOpacity="0.65"
        initial={{ pathLength: 0, opacity: 0 }}
        animate={{ pathLength: 1, opacity: 1 }}
        transition={{ duration: 1.55, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
      />

      {[56, 324].map((x) => (
        <g key={x}>
          <motion.circle
            cx={x}
            cy="230"
            r="3"
            fill="#DFC488"
            initial={{ scale: 0, opacity: 0 }}
            animate={{ scale: 1, opacity: 0.9 }}
            transition={{ delay: 0.75 }}
          />
          <motion.path
            d={`M ${x} 206 L ${x} 222 M ${x} 238 L ${x} 254`}
            strokeWidth="0.9"
            strokeOpacity="0.65"
            initial={{ pathLength: 0 }}
            animate={{ pathLength: 1 }}
            transition={{ duration: 0.85, delay: 0.65 }}
          />
        </g>
      ))}

      {[0, 1].map((flip) => (
        <g
          key={flip}
          transform={flip === 1 ? 'translate(0, 460) scale(1, -1)' : undefined}
        >
          <motion.path
            d="M 190 18 C 181 26, 180 38, 190 42 C 200 38, 199 26, 190 18 Z"
            strokeWidth="1.2"
            fill="#DFC488"
            fillOpacity="0.18"
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.85, delay: 0.45 }}
          />
          {[-1, 1].map((dir) => (
            <g
              key={dir}
              transform={dir === -1 ? 'translate(380, 0) scale(-1, 1)' : undefined}
            >
              <motion.path
                d="M 190 40 C 216 26, 246 28, 260 44 C 270 55, 258 68, 246 62 C 237 58, 240 46, 249 47"
                strokeWidth="1.15"
                initial={{ pathLength: 0 }}
                animate={{ pathLength: 1 }}
                transition={{ duration: 1.15, delay: 0.4 }}
              />
              <motion.path
                d="M 262 56 C 284 56, 304 72, 306 94 C 308 108, 294 114, 286 105 C 280 98, 288 89, 295 93"
                strokeWidth="1.05"
                strokeOpacity="0.85"
                initial={{ pathLength: 0 }}
                animate={{ pathLength: 1 }}
                transition={{ duration: 1.05, delay: 0.55 }}
              />
              <motion.path
                d="M 310 122 C 326 116, 336 100, 328 88 C 321 78, 308 86, 314 97"
                strokeWidth="0.95"
                strokeOpacity="0.7"
                initial={{ pathLength: 0 }}
                animate={{ pathLength: 1 }}
                transition={{ duration: 0.95, delay: 0.65 }}
              />
              <motion.path
                d="M 218 32 C 224 22, 236 22, 238 30 C 232 35, 224 35, 218 32 Z"
                strokeWidth="0.9"
                fill="#DFC488"
                fillOpacity="0.22"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.75 }}
              />
              <circle cx="275" cy="46" r="1.8" fill="#F8E9C4" />
            </g>
          ))}
        </g>
      ))}
    </g>
  </svg>
);

/**
 * Pressed olive-eucalyptus botanical sprig with subtle gilded tips tucked behind the wax seal.
 */
const PressedEnvelopeSprig: React.FC = () => (
  <svg
    viewBox="0 0 180 180"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    aria-hidden="true"
    className="w-36 h-36 sm:w-44 sm:h-44 drop-shadow-[0_6px_12px_rgba(16,20,10,0.45)] pointer-events-none"
  >
    <g strokeLinecap="round" strokeLinejoin="round">
      <path d="M 38 148 Q 88 92 146 28" stroke="#D9C38C" strokeWidth="1.4" />
      <path d="M 88 94 Q 112 96 144 82" stroke="#D9C38C" strokeWidth="1.1" />
      <path d="M 74 110 Q 56 80 62 46" stroke="#D9C38C" strokeWidth="1.1" />

      <path d="M 118 58 C 122 42, 138 36, 144 46 C 138 56, 128 60, 118 58 Z" fill="#E3D7B8" stroke="#A69362" strokeWidth="0.8" />
      <path d="M 102 76 C 90 66, 90 48, 102 44 C 108 56, 108 66, 102 76 Z" fill="#D5C8A6" stroke="#968456" strokeWidth="0.8" />
      <path d="M 108 82 C 124 76, 138 82, 138 92 C 126 94, 116 90, 108 82 Z" fill="#E7DEC4" stroke="#A69362" strokeWidth="0.8" />
      <path d="M 64 78 C 50 72, 44 58, 52 50 C 60 58, 64 68, 64 78 Z" fill="#D9CDA9" stroke="#968456" strokeWidth="0.8" />
      <path d="M 62 56 C 68 42, 78 36, 84 42 C 78 52, 70 58, 62 56 Z" fill="#EDE4CB" stroke="#A69362" strokeWidth="0.8" />

      <circle cx="147" cy="27" r="3.4" fill="#FAF6EC" stroke="#C5AE74" strokeWidth="0.8" />
      <circle cx="145" cy="81" r="2.8" fill="#FAF6EC" stroke="#C5AE74" strokeWidth="0.8" />
      <circle cx="132" cy="64" r="2.4" fill="#F2EFE6" stroke="#C5AE74" strokeWidth="0.8" />
      <circle cx="62" cy="43" r="2.6" fill="#FAF6EC" stroke="#C5AE74" strokeWidth="0.8" />
    </g>
  </svg>
);

/**
 * Interactive Sculpted Ivory-Champagne & Antique-Gold Wax Seal with a serene,
 * cohesive unsealing animation (gentle lift, expanding champagne halo, and soft dissolve).
 */
const AnimatedWaxSeal: React.FC<{
  isBreaking: boolean;
  isPulsing: boolean;
  onTrigger: () => void;
}> = ({ isBreaking, isPulsing, onTrigger }) => {
  return (
    <motion.button
      type="button"
      onClick={onTrigger}
      aria-label="Abrir envelope do convite"
      animate={isPulsing ? { scale: [1, 1.03, 1] } : { scale: 1 }}
      transition={{ duration: 2.8, repeat: isPulsing ? Infinity : 0, ease: 'easeInOut' }}
      className="relative w-24 h-24 sm:w-28 sm:h-28 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F8E9C4] rounded-full block"
    >
      {/* Delicate expanding champagne-cream halo ring on unseal */}
      <motion.div
        initial={{ opacity: 0, scale: 0.88 }}
        animate={
          isBreaking
            ? { opacity: [0, 0.65, 0], scale: [0.88, 1.25, 1.52] }
            : { opacity: 0, scale: 0.88 }
        }
        transition={{ duration: 0.95, ease: [0.22, 1, 0.36, 1] }}
        className="absolute inset-0 rounded-full border border-[#F5E1B0]/80 pointer-events-none"
        aria-hidden="true"
      />

      {/* Soft warm champagne luminescence bloom behind the seal */}
      <motion.div
        initial={{ opacity: 0, scale: 0.82 }}
        animate={
          isBreaking
            ? { opacity: [0, 0.58, 0], scale: [0.82, 1.22, 1.44] }
            : { opacity: 0, scale: 0.82 }
        }
        transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
        className="absolute inset-0 rounded-full pointer-events-none"
        style={{
          background:
            'radial-gradient(circle, rgba(250,246,236,0.58) 0%, rgba(223,196,136,0.22) 52%, transparent 74%)',
        }}
        aria-hidden="true"
      />

      {/* Intact Sculpted Ivory-Champagne Wax Seal with Olive-Gold Embossed R & F Monogram */}
      <motion.svg
        viewBox="0 0 120 120"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
        initial={{ y: 0, scale: 1, rotate: 0, opacity: 1, filter: 'blur(0px)' }}
        animate={
          isBreaking
            ? {
                y: -26,
                scale: [1, 1.07, 0.96],
                rotate: -6,
                opacity: 0,
                filter: 'blur(3px)',
              }
            : {
                y: 0,
                scale: 1,
                rotate: 0,
                opacity: 1,
                filter: 'blur(0px)',
              }
        }
        transition={{
          duration: 0.88,
          delay: isBreaking ? 0.08 : 0,
          ease: [0.22, 1, 0.36, 1],
        }}
        className="relative w-full h-full drop-shadow-[0_12px_22px_rgba(15,19,9,0.56)]"
      >
        <defs>
          <radialGradient id="ivoryWaxRim" cx="34%" cy="28%" r="76%">
            <stop offset="0%" stopColor="#FAF6EC" />
            <stop offset="44%" stopColor="#E6DCC2" />
            <stop offset="82%" stopColor="#C8B992" />
            <stop offset="100%" stopColor="#9E8D62" />
          </radialGradient>
          <radialGradient id="ivoryWaxWell" cx="62%" cy="62%" r="68%">
            <stop offset="0%" stopColor="#F3ECE0" />
            <stop offset="65%" stopColor="#DDD2B6" />
            <stop offset="100%" stopColor="#B8A982" />
          </radialGradient>
        </defs>

        {/* Organic hand-pressed wax outer rim */}
        <path
          d="M 60 8 C 73 7, 84 12, 93 20 C 103 28, 111 40, 110 54 C 113 67, 107 82, 97 92 C 87 102, 74 112, 60 110 C 45 113, 32 105, 22 95 C 12 85, 6 72, 9 57 C 6 43, 13 29, 23 20 C 33 11, 46 9, 60 8 Z"
          fill="url(#ivoryWaxRim)"
          stroke="#978458"
          strokeWidth="1"
        />

        {/* Delicate upper-left specular wax highlight */}
        <path
          d="M 22 30 C 31 19, 45 13, 61 13 C 77 13, 91 20, 99 32"
          stroke="#FFFFFF"
          strokeWidth="1.4"
          strokeOpacity="0.72"
          strokeLinecap="round"
        />

        {/* Recessed central medallion */}
        <circle
          cx="60"
          cy="59"
          r="35"
          fill="url(#ivoryWaxWell)"
          stroke="#A89566"
          strokeWidth="1.4"
        />
        <circle
          cx="60"
          cy="59"
          r="32.5"
          fill="none"
          stroke="#FAF6EC"
          strokeWidth="1"
          strokeOpacity="0.65"
        />
        <circle
          cx="60"
          cy="59"
          r="27.5"
          fill="none"
          stroke="#6E7855"
          strokeOpacity="0.55"
          strokeWidth="1"
          strokeDasharray="1.5 4.2"
          strokeLinecap="round"
        />

        {/* Small botanical crest leaf above initials */}
        <path
          d="M 60 36 C 57 39, 57 42, 60 44 C 63 42, 63 39, 60 36 Z"
          fill="#4A5438"
          fillOpacity="0.72"
        />

        {/* Olive-ink embossed couple monogram */}
        <text
          x="60"
          y="67"
          textAnchor="middle"
          fill="#3B442C"
          fontFamily="Great Vibes, cursive"
          fontSize="26"
        >
          R &amp; F
        </text>
      </motion.svg>
    </motion.button>
  );
};

/**
 * Delicate engraved botanical butterfly on the rising invitation card.
 */
const BotanicalButterfly: React.FC = () => (
  <svg
    viewBox="0 0 120 90"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    aria-hidden="true"
    className="w-16 h-12 sm:w-20 sm:h-14 mx-auto"
  >
    <g stroke="#4A5438" strokeLinecap="round" strokeLinejoin="round">
      <path
        d="M 60 44 C 46 16, 14 8, 16 34 C 17 50, 38 54, 58 48 Z"
        fill="#EFECE2"
        strokeWidth="1.15"
      />
      <path
        d="M 60 44 C 74 16, 106 8, 104 34 C 103 50, 82 54, 62 48 Z"
        fill="#EFECE2"
        strokeWidth="1.15"
      />
      <path
        d="M 58 49 C 40 52, 24 68, 34 78 C 44 85, 56 72, 59 54 Z"
        fill="#E5DFD0"
        strokeWidth="1.1"
      />
      <path
        d="M 62 49 C 80 52, 96 68, 86 78 C 76 85, 64 72, 61 54 Z"
        fill="#E5DFD0"
        strokeWidth="1.1"
      />
      <path d="M 55 43 C 42 32, 30 28, 22 30" strokeWidth="0.7" strokeOpacity="0.55" />
      <path d="M 65 43 C 78 32, 90 28, 98 30" strokeWidth="0.7" strokeOpacity="0.55" />
      <path d="M 55 54 C 46 62, 40 68, 37 73" strokeWidth="0.7" strokeOpacity="0.55" />
      <path d="M 65 54 C 74 62, 80 68, 83 73" strokeWidth="0.7" strokeOpacity="0.55" />
      <ellipse cx="60" cy="51" rx="2.3" ry="12" fill="#4A5438" />
      <path d="M 59 39 C 56 30, 50 26, 46 26" strokeWidth="0.9" />
      <path d="M 61 39 C 64 30, 70 26, 74 26" strokeWidth="0.9" />
    </g>
  </svg>
);

type IntroStage = 'cover' | 'sealed' | 'opening' | 'fading' | 'done';

export const EnvelopeIntro: React.FC<{
  isOpen: boolean;
  onFadeStart?: () => void;
  onComplete: () => void;
}> = ({ isOpen, onFadeStart, onComplete }) => {
  const shouldReduceMotion = useReducedMotion();
  const [stage, setStage] = useState<IntroStage>('cover');
  const timersRef = useRef<number[]>([]);

  const clearTimers = () => {
    timersRef.current.forEach((id) => window.clearTimeout(id));
    timersRef.current = [];
  };

  const beginSmoothExit = (delayMs = 0) => {
    const startFade = window.setTimeout(() => {
      setStage('fading');
      onFadeStart?.();
      const finish = window.setTimeout(() => {
        setStage('done');
        onComplete();
      }, 1650);
      timersRef.current.push(finish);
    }, delayMs);
    timersRef.current.push(startFade);
  };

  useEffect(() => {
    if (!isOpen) {
      clearTimers();
      return;
    }
    if (shouldReduceMotion) {
      onFadeStart?.();
      onComplete();
      return;
    }

    setStage('cover');
    clearTimers();
    const t1 = window.setTimeout(() => setStage('sealed'), 2400);
    timersRef.current = [t1];

    return clearTimers;
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [isOpen, shouldReduceMotion]);

  const handleCoverAdvance = () => {
    if (stage === 'cover') {
      clearTimers();
      setStage('sealed');
    }
  };

  const handleSealTrigger = () => {
    if (stage === 'sealed') {
      clearTimers();
      setStage('opening');
      beginSmoothExit(3500);
    }
  };

  const handleSkip = () => {
    clearTimers();
    setStage('fading');
    onFadeStart?.();
    const finish = window.setTimeout(() => {
      setStage('done');
      onComplete();
    }, 850);
    timersRef.current = [finish];
  };

  if (!isOpen && stage === 'done') return null;

  const isSealBreaking = stage === 'opening' || stage === 'fading';

  return (
    <AnimatePresence>
      {isOpen && stage !== 'done' && (
        <motion.div
          key="envelope-intro-overlay"
          initial={{ opacity: 1, scale: 1, filter: 'blur(0px)' }}
          animate={
            stage === 'fading'
              ? { opacity: 0, scale: 1.035, filter: 'blur(6px)' }
              : { opacity: 1, scale: 1, filter: 'blur(0px)' }
          }
          exit={{ opacity: 0 }}
          transition={{ duration: 1.65, ease: [0.22, 1, 0.36, 1] }}
          className={`fixed inset-0 z-50 flex items-center justify-center bg-[#424B32] overflow-hidden select-none ${
            stage === 'fading' ? 'pointer-events-none' : ''
          }`}
          aria-label="Animação de abertura do convite"
        >
          {/* SVG Cotton Paper Grain & Ambient Lighting */}
          <svg className="absolute inset-0 w-full h-full opacity-[0.14] pointer-events-none" aria-hidden="true">
            <filter id="cottonPaperNoise">
              <feTurbulence type="fractalNoise" baseFrequency="0.82" numOctaves="3" stitchTiles="stitch" />
              <feColorMatrix type="saturate" values="0" />
            </filter>
            <rect width="100%" height="100%" filter="url(#cottonPaperNoise)" />
          </svg>

          <div
            className="absolute inset-0 pointer-events-none"
            style={{
              background:
                'radial-gradient(circle at 55% 42%, rgba(114, 128, 86, 0.36) 0%, rgba(36, 43, 25, 0.84) 100%)',
            }}
            aria-hidden="true"
          />

          {/* Soft Dappled Sunlight Foliage Shadow across top-left */}
          <motion.svg
            viewBox="0 0 320 320"
            fill="none"
            aria-hidden="true"
            animate={{ x: [0, 8, 0], y: [0, 5, 0] }}
            transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
            className="absolute -top-8 -left-10 w-64 sm:w-96 h-auto opacity-30 blur-[8px] pointer-events-none"
          >
            <g fill="#191F10">
              <path d="M 10 10 Q 95 48 180 115" stroke="#191F10" strokeWidth="10" />
              <ellipse cx="75" cy="45" rx="34" ry="12" transform="rotate(24 75 45)" />
              <ellipse cx="115" cy="82" rx="38" ry="13" transform="rotate(-12 115 82)" />
              <ellipse cx="152" cy="112" rx="32" ry="11" transform="rotate(35 152 112)" />
              <ellipse cx="52" cy="94" rx="30" ry="11" transform="rotate(64 52 94)" />
            </g>
          </motion.svg>

          {/* Quiet skip action in top-right */}
          <button
            type="button"
            onClick={handleSkip}
            className="absolute top-5 right-6 z-50 text-[11px] uppercase tracking-[0.22em] text-[#EFECE2]/75 hover:text-[#FAF8F3] border-b border-[#EFECE2]/35 hover:border-[#FAF8F3] pb-0.5 transition-colors cursor-pointer"
          >
            Pular
          </button>

          <AnimatePresence mode="wait">
            {/* STAGE 1: Olive Cover with Ornate Gold Filigree Crest & Script Names */}
            {stage === 'cover' && (
              <motion.div
                key="stage-cover"
                initial={{ opacity: 0, scale: 0.97 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 1.015 }}
                transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
                onClick={handleCoverAdvance}
                className="relative z-10 w-full max-w-md px-6 flex flex-col items-center justify-center cursor-pointer"
              >
                <div className="relative w-full flex items-center justify-center">
                  <FiligreeCrest />
                  <motion.div
                    initial={{ opacity: 0, y: 12 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 1.05, delay: 0.45, ease: [0.16, 1, 0.3, 1] }}
                    className="absolute inset-0 flex flex-col items-center justify-center text-center px-10"
                  >
                    <span className="font-script text-5xl sm:text-[3.5rem] leading-[1.08] text-[#FAF8F3] drop-shadow-sm">
                      Ryan
                    </span>
                    <span className="font-script text-3xl sm:text-4xl text-[#DFC488] my-0.5">
                      &amp;
                    </span>
                    <span className="font-script text-5xl sm:text-[3.5rem] leading-[1.08] text-[#FAF8F3] drop-shadow-sm">
                      Fran
                    </span>
                  </motion.div>
                </div>
              </motion.div>
            )}

            {/* STAGE 2 & 3: Classic Olive Envelope with Gold Accents -> Seal Cracks Open -> Flap Unfolds -> Card Rises */}
            {(stage === 'sealed' || stage === 'opening' || stage === 'fading') && (
              <motion.div
                key="stage-envelope"
                initial={{ opacity: 0, scale: 0.96 }}
                animate={
                  stage === 'fading'
                    ? { opacity: 0, scale: 1.02, y: -12 }
                    : { opacity: 1, scale: 1, y: 0 }
                }
                transition={{
                  duration: stage === 'fading' ? 1.6 : 0.85,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className="relative z-10 w-full max-w-[360px] sm:max-w-[430px] px-4 flex flex-col items-center"
              >
                <div
                  className="relative w-full aspect-[3/4] max-h-[550px]"
                  style={{ perspective: '1400px' }}
                >
                  {/* Envelope Interior + Gilded Botanical Liner */}
                  <div className="absolute inset-0 rounded-2xl bg-[#343D25] border border-[#DFC488]/35 shadow-[0_32px_75px_rgba(12,16,8,0.7)] overflow-hidden">
                    <svg
                      viewBox="0 0 360 480"
                      fill="none"
                      xmlns="http://www.w3.org/2000/svg"
                      className="absolute inset-0 w-full h-full opacity-65"
                      preserveAspectRatio="none"
                    >
                      <defs>
                        <linearGradient id="linerBg" x1="180" y1="0" x2="180" y2="260" gradientUnits="userSpaceOnUse">
                          <stop offset="0%" stopColor="#65714E" />
                          <stop offset="100%" stopColor="#353E26" />
                        </linearGradient>
                      </defs>
                      <rect x="8" y="8" width="344" height="260" rx="10" fill="url(#linerBg)" stroke="#DFC488" strokeOpacity="0.48" strokeWidth="1.1" />
                      <g stroke="#F5E3B8" strokeOpacity="0.48" strokeWidth="1" strokeLinecap="round">
                        <path d="M 180 28 C 145 28, 118 46, 98 74" />
                        <path d="M 180 28 C 215 28, 242 46, 262 74" />
                        <ellipse cx="140" cy="40" rx="10" ry="4" transform="rotate(-18 140 40)" />
                        <ellipse cx="220" cy="40" rx="10" ry="4" transform="rotate(18 220 40)" />
                        <ellipse cx="116" cy="58" rx="9" ry="4" transform="rotate(-38 116 58)" />
                        <ellipse cx="244" cy="58" rx="9" ry="4" transform="rotate(38 244 58)" />
                        <circle cx="180" cy="28" r="3" fill="#DFC488" fillOpacity="0.5" />
                      </g>
                    </svg>
                  </div>

                  {/* Rising Archival Cream Invitation Card */}
                  <motion.div
                    initial={{ y: 58, opacity: 0, scale: 0.94 }}
                    animate={
                      stage === 'fading'
                        ? { y: -56, opacity: 1, scale: 1.02 }
                        : stage === 'opening'
                          ? { y: -42, opacity: 1, scale: 1 }
                          : { y: 58, opacity: 0, scale: 0.94 }
                    }
                    transition={{
                      duration: 1.55,
                      delay: stage === 'opening' ? 0.72 : 0,
                      ease: [0.22, 1, 0.36, 1],
                    }}
                    className="absolute inset-x-4 top-5 bottom-8 z-20 rounded-xl linen-paper text-[#2D3421] border border-[#D4B878]/65 shadow-2xl px-5 py-7 flex flex-col items-center justify-between text-center"
                  >
                    {/* Fine inset antique-gold frame inside card */}
                    <div className="absolute inset-2.5 rounded-lg border border-[#B89752]/35 pointer-events-none" />

                    <BotanicalGarland variant="top" className="max-w-[235px] opacity-85" />

                    <div className="my-auto flex flex-col items-center">
                      <motion.div
                        animate={
                          stage === 'opening' || stage === 'fading'
                            ? { y: [4, -2, 0], scale: [0.9, 1.04, 1] }
                            : {}
                        }
                        transition={{ duration: 1.4, delay: 0.95 }}
                      >
                        <BotanicalButterfly />
                      </motion.div>

                      <p className="mt-3 text-[11px] uppercase tracking-[0.28em] text-[#5E664F]">
                        Você está convidado
                      </p>
                      <h2 className="mt-2 font-script text-4xl sm:text-[2.7rem] text-[#3B442C] leading-tight">
                        Ryan &amp; Fran
                      </h2>
                      <LeafDivider className="my-3" />
                      <p className="text-xs uppercase tracking-[0.22em] text-[#4A5438] tabular-nums">
                        10 · Outubro · 2026
                      </p>
                      <p className="mt-1 text-xs italic text-[#5E664F]">
                        Passo Fundo, RS
                      </p>
                    </div>

                    <div className="w-12 h-px bg-[#C7AA6B]/65" />
                  </motion.div>

                  {/* Classic Olive Side & Bottom Flaps with Champagne-Gold Piping & Corner Details */}
                  <svg
                    viewBox="0 0 360 480"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                    className="absolute inset-0 w-full h-full z-[25] pointer-events-none rounded-2xl overflow-hidden"
                    preserveAspectRatio="none"
                  >
                    <defs>
                      <linearGradient id="leftFlapGrad" x1="0" y1="0" x2="180" y2="300" gradientUnits="userSpaceOnUse">
                        <stop offset="0%" stopColor="#566242" />
                        <stop offset="100%" stopColor="#434D32" />
                      </linearGradient>
                      <linearGradient id="rightFlapGrad" x1="360" y1="0" x2="180" y2="300" gradientUnits="userSpaceOnUse">
                        <stop offset="0%" stopColor="#4D573A" />
                        <stop offset="100%" stopColor="#3B442C" />
                      </linearGradient>
                      <linearGradient id="bottomFlapGrad" x1="180" y1="220" x2="180" y2="480" gradientUnits="userSpaceOnUse">
                        <stop offset="0%" stopColor="#5C6847" />
                        <stop offset="50%" stopColor="#4C5639" />
                        <stop offset="100%" stopColor="#3D462D" />
                      </linearGradient>
                      <linearGradient id="antiqueGoldStroke" x1="0" y1="0" x2="360" y2="480" gradientUnits="userSpaceOnUse">
                        <stop offset="0%" stopColor="#F5E1B0" />
                        <stop offset="50%" stopColor="#D4B572" />
                        <stop offset="100%" stopColor="#AC8B46" />
                      </linearGradient>
                      <filter id="flapShadow" x="-10%" y="-10%" width="120%" height="120%">
                        <feDropShadow dx="0" dy="-4" stdDeviation="6" floodColor="#181D10" floodOpacity="0.48" />
                      </filter>
                    </defs>

                    {/* Left & Right Folded Flaps with subtle gold seam edge */}
                    <path
                      d="M 0 0 L 188 250 L 0 480 Z"
                      fill="url(#leftFlapGrad)"
                      stroke="url(#antiqueGoldStroke)"
                      strokeOpacity="0.42"
                      strokeWidth="1.1"
                    />
                    <path
                      d="M 360 0 L 172 250 L 360 480 Z"
                      fill="url(#rightFlapGrad)"
                      stroke="url(#antiqueGoldStroke)"
                      strokeOpacity="0.36"
                      strokeWidth="1.1"
                    />

                    {/* Bottom Curved-Tip Baronial Flap with Double Gold Trim & Corner Filigree */}
                    <g filter="url(#flapShadow)">
                      <path
                        d="M 0 480 L 152 248 Q 180 218 208 248 L 360 480 Z"
                        fill="url(#bottomFlapGrad)"
                        stroke="url(#antiqueGoldStroke)"
                        strokeOpacity="0.62"
                        strokeWidth="1.3"
                      />
                      {/* Inset gilded border parallel to bottom flap fold */}
                      <path
                        d="M 14 474 L 158 258 Q 180 234 202 258 L 346 474"
                        fill="none"
                        stroke="url(#antiqueGoldStroke)"
                        strokeOpacity="0.48"
                        strokeWidth="0.95"
                      />
                    </g>

                    {/* Gilded botanical corner scrollwork & central finial on lower flap */}
                    <g stroke="url(#antiqueGoldStroke)" strokeOpacity="0.6" strokeWidth="1.05" strokeLinecap="round">
                      <path d="M 34 456 Q 58 432 86 446 C 74 452, 64 446, 68 438" />
                      <path d="M 326 456 Q 302 432 274 446 C 286 452, 296 446, 292 438" />
                      <path d="M 164 446 Q 180 434 196 446" />
                      <circle cx="180" cy="442" r="2.6" fill="#EAD196" fillOpacity="0.65" />
                      <circle cx="96" cy="448" r="1.4" fill="#EAD196" fillOpacity="0.6" />
                      <circle cx="264" cy="448" r="1.4" fill="#EAD196" fillOpacity="0.6" />
                    </g>
                  </svg>

                  {/* Top Rounded-Point European Baronial Flap with Gold Trim & Filigree Crest */}
                  <motion.div
                    style={{ transformOrigin: 'top center', transformStyle: 'preserve-3d' }}
                    initial={{ rotateX: 0 }}
                    animate={
                      isSealBreaking
                        ? { rotateX: 175, opacity: 0.12 }
                        : { rotateX: 0, opacity: 1 }
                    }
                    transition={{
                      duration: 1.35,
                      delay: isSealBreaking ? 0.36 : 0,
                      ease: [0.22, 1, 0.36, 1],
                    }}
                    className="absolute inset-x-0 top-0 h-[58%] z-30 pointer-events-none"
                  >
                    <svg
                      viewBox="0 0 360 280"
                      fill="none"
                      xmlns="http://www.w3.org/2000/svg"
                      className="w-full h-full drop-shadow-[0_14px_22px_rgba(14,18,8,0.52)]"
                      preserveAspectRatio="none"
                    >
                      <defs>
                        <linearGradient id="topFlapGrad" x1="180" y1="0" x2="180" y2="270" gradientUnits="userSpaceOnUse">
                          <stop offset="0%" stopColor="#4F5A3C" />
                          <stop offset="70%" stopColor="#5D6948" />
                          <stop offset="100%" stopColor="#495337" />
                        </linearGradient>
                        <linearGradient id="topFlapGold" x1="0" y1="0" x2="360" y2="270" gradientUnits="userSpaceOnUse">
                          <stop offset="0%" stopColor="#F5E1B0" />
                          <stop offset="50%" stopColor="#D4B572" />
                          <stop offset="100%" stopColor="#B3924C" />
                        </linearGradient>
                      </defs>
                      {/* Rounded baronial flap */}
                      <path
                        d="M 0 0 L 360 0 L 210 240 Q 180 276 150 240 Z"
                        fill="url(#topFlapGrad)"
                        stroke="url(#topFlapGold)"
                        strokeOpacity="0.65"
                        strokeWidth="1.35"
                      />
                      {/* Inset double champagne-gold hairline border following the flap curve */}
                      <path
                        d="M 14 10 L 346 10 L 204 228 Q 180 258 156 228 Z"
                        fill="none"
                        stroke="url(#topFlapGold)"
                        strokeOpacity="0.54"
                        strokeWidth="1"
                      />
                      {/* Gilded top corner flourishes & central crest */}
                      <g stroke="url(#topFlapGold)" strokeOpacity="0.62" strokeWidth="1" strokeLinecap="round">
                        <path d="M 32 22 Q 52 22 60 38" />
                        <path d="M 328 22 Q 308 22 300 38" />
                        <path d="M 180 126 C 165 112, 146 112, 136 122 C 148 128, 160 124, 166 118" />
                        <path d="M 180 126 C 195 112, 214 112, 224 122 C 212 128, 200 124, 194 118" />
                        <path d="M 180 112 L 184 118 L 180 124 L 176 118 Z" fill="#EAD196" fillOpacity="0.58" />
                      </g>
                    </svg>
                  </motion.div>

                  {/* Pressed Botanical Sprig tucked delicately beneath the Wax Seal */}
                  <motion.div
                    initial={{ opacity: 0, rotate: -10, scale: 0.92 }}
                    animate={
                      isSealBreaking
                        ? { opacity: 0, x: 24, y: -22, rotate: 14, scale: 1.04 }
                        : { opacity: 1, x: 0, y: 0, rotate: 0, scale: 1 }
                    }
                    transition={{
                      duration: 0.72,
                      delay: isSealBreaking ? 0.25 : 0,
                      ease: [0.16, 1, 0.3, 1],
                    }}
                    className="absolute left-1/2 top-[48%] -translate-x-[36%] -translate-y-[58%] z-[35] pointer-events-none"
                  >
                    <PressedEnvelopeSprig />
                  </motion.div>

                  {/* Centered Sculpted Antique-Gold Wax Seal with Cracking & Parting Animation */}
                  <motion.div
                    initial={{ opacity: 0, scale: 0.88 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
                    className="absolute left-1/2 top-[49%] -translate-x-1/2 -translate-y-1/2 z-40"
                  >
                    <AnimatedWaxSeal
                      isBreaking={isSealBreaking}
                      isPulsing={stage === 'sealed'}
                      onTrigger={handleSealTrigger}
                    />
                  </motion.div>
                </div>

                {stage === 'sealed' && (
                  <motion.p
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 0.85 }}
                    transition={{ duration: 0.5 }}
                    className="mt-5 text-[11px] uppercase tracking-[0.24em] text-[#EAD8A8]"
                  >
                    Toque no selo para abrir
                  </motion.p>
                )}
              </motion.div>
            )}
          </AnimatePresence>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
