import React, { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import {
  GoldHeartDivider,
  OliveLeafSprig,
  WhiteRoseCornerSpray,
} from './BotanicalIllustrations';

/**
 * Pressed olive-eucalyptus botanical sprig with subtle white gypsophila buds
 * tucked delicately behind the wax seal.
 */
const PressedEnvelopeSprig: React.FC = () => (
  <svg
    viewBox="0 0 180 180"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    aria-hidden="true"
    className="w-36 h-36 sm:w-44 sm:h-44 drop-shadow-[0_6px_12px_rgba(67,75,45,0.22)] pointer-events-none"
  >
    <g strokeLinecap="round" strokeLinejoin="round">
      <path d="M 38 148 Q 88 92 146 28" stroke="#5D6B47" strokeWidth="1.4" />
      <path d="M 88 94 Q 112 96 144 82" stroke="#5D6B47" strokeWidth="1.1" />
      <path d="M 74 110 Q 56 80 62 46" stroke="#5D6B47" strokeWidth="1.1" />

      <path d="M 118 58 C 122 42, 138 36, 144 46 C 138 56, 128 60, 118 58 Z" fill="#6E7B56" stroke="#434B2D" strokeWidth="0.7" />
      <path d="M 102 76 C 90 66, 90 48, 102 44 C 108 56, 108 66, 102 76 Z" fill="#85936B" stroke="#434B2D" strokeWidth="0.7" />
      <path d="M 108 82 C 124 76, 138 82, 138 92 C 126 94, 116 90, 108 82 Z" fill="#6E7B56" stroke="#434B2D" strokeWidth="0.7" />
      <path d="M 64 78 C 50 72, 44 58, 52 50 C 60 58, 64 68, 64 78 Z" fill="#85936B" stroke="#434B2D" strokeWidth="0.7" />
      <path d="M 62 56 C 68 42, 78 36, 84 42 C 78 52, 70 58, 62 56 Z" fill="#6E7B56" stroke="#434B2D" strokeWidth="0.7" />

      <circle cx="147" cy="27" r="3.6" fill="#FFFFFF" stroke="#DFD2B6" strokeWidth="0.8" />
      <circle cx="145" cy="81" r="3" fill="#FFFFFF" stroke="#DFD2B6" strokeWidth="0.8" />
      <circle cx="132" cy="64" r="2.6" fill="#FAF7F0" stroke="#DFD2B6" strokeWidth="0.8" />
      <circle cx="62" cy="43" r="2.8" fill="#FFFFFF" stroke="#DFD2B6" strokeWidth="0.8" />
    </g>
  </svg>
);

/**
 * Interactive Sculpted Champagne-Gold Wax Seal with F & R monogram.
 * Opens strictly upon user tap or click with an expanding golden halo & soft dissolve.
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
      aria-label="Toque para abrir o envelope do convite"
      animate={isPulsing ? { scale: [1, 1.035, 1] } : { scale: 1 }}
      transition={{ duration: 2.8, repeat: isPulsing ? Infinity : 0, ease: 'easeInOut' }}
      className="relative w-24 h-24 sm:w-28 sm:h-28 cursor-pointer touch-manipulation focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#B99756] rounded-full block"
    >
      {/* Delicate expanding champagne-gold halo ring on unseal */}
      <motion.div
        initial={{ opacity: 0, scale: 0.88 }}
        animate={
          isBreaking
            ? { opacity: [0, 0.72, 0], scale: [0.88, 1.25, 1.54] }
            : { opacity: 0, scale: 0.88 }
        }
        transition={{ duration: 0.95, ease: [0.22, 1, 0.36, 1] }}
        className="absolute inset-0 rounded-full border border-[#B99756]/80 pointer-events-none"
        aria-hidden="true"
      />

      {/* Soft warm champagne luminescence bloom behind the seal */}
      <motion.div
        initial={{ opacity: 0, scale: 0.82 }}
        animate={
          isBreaking
            ? { opacity: [0, 0.55, 0], scale: [0.82, 1.22, 1.44] }
            : { opacity: 0, scale: 0.82 }
        }
        transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
        className="absolute inset-0 rounded-full pointer-events-none"
        style={{
          background:
            'radial-gradient(circle, rgba(213,186,130,0.6) 0%, rgba(185,151,86,0.22) 52%, transparent 74%)',
        }}
        aria-hidden="true"
      />

      {/* Intact Sculpted Champagne-Gold Wax Seal with Moss-Olive Embossed F & R Monogram */}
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
        className="relative w-full h-full drop-shadow-[0_10px_20px_rgba(67,75,45,0.28)]"
      >
        <defs>
          <radialGradient id="goldWaxRim" cx="34%" cy="28%" r="76%">
            <stop offset="0%" stopColor="#FBF3DF" />
            <stop offset="44%" stopColor="#DFC690" />
            <stop offset="82%" stopColor="#C1A05F" />
            <stop offset="100%" stopColor="#9B7C41" />
          </radialGradient>
          <radialGradient id="goldWaxWell" cx="62%" cy="62%" r="68%">
            <stop offset="0%" stopColor="#F5E9CE" />
            <stop offset="65%" stopColor="#D7BC82" />
            <stop offset="100%" stopColor="#B59555" />
          </radialGradient>
        </defs>

        <path
          d="M 60 8 C 73 7, 84 12, 93 20 C 103 28, 111 40, 110 54 C 113 67, 107 82, 97 92 C 87 102, 74 112, 60 110 C 45 113, 32 105, 22 95 C 12 85, 6 72, 9 57 C 6 43, 13 29, 23 20 C 33 11, 46 9, 60 8 Z"
          fill="url(#goldWaxRim)"
          stroke="#96773D"
          strokeWidth="1"
        />

        <path
          d="M 22 30 C 31 19, 45 13, 61 13 C 77 13, 91 20, 99 32"
          stroke="#FFFFFF"
          strokeWidth="1.4"
          strokeOpacity="0.72"
          strokeLinecap="round"
        />

        <circle
          cx="60"
          cy="59"
          r="35"
          fill="url(#goldWaxWell)"
          stroke="#9C7E42"
          strokeWidth="1.4"
        />
        <circle
          cx="60"
          cy="59"
          r="32.5"
          fill="none"
          stroke="#FAF7F0"
          strokeWidth="1"
          strokeOpacity="0.65"
        />
        <circle
          cx="60"
          cy="59"
          r="27.5"
          fill="none"
          stroke="#434B2D"
          strokeOpacity="0.55"
          strokeWidth="1"
          strokeDasharray="1.5 4.2"
          strokeLinecap="round"
        />

        <path
          d="M 60 36 C 57 39, 57 42, 60 44 C 63 42, 63 39, 60 36 Z"
          fill="#434B2D"
          fillOpacity="0.78"
        />

        <text
          x="60"
          y="67"
          textAnchor="middle"
          fill="#353C23"
          fontFamily="Great Vibes, cursive"
          fontSize="26"
        >
          F &amp; R
        </text>
      </motion.svg>
    </motion.button>
  );
};

type IntroStage = 'sealed' | 'opening' | 'fading' | 'done';

export const EnvelopeIntro: React.FC<{
  isOpen: boolean;
  onFadeStart?: () => void;
  onComplete: () => void;
}> = ({ isOpen, onFadeStart, onComplete }) => {
  const shouldReduceMotion = useReducedMotion();
  const [stage, setStage] = useState<IntroStage>('sealed');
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
      }, 1550);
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

    setStage('sealed');
    clearTimers();

    return clearTimers;
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [isOpen, shouldReduceMotion]);

  const handleSealTrigger = () => {
    if (stage === 'sealed') {
      clearTimers();
      setStage('opening');
      beginSmoothExit(3400);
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
              ? { opacity: 0, scale: 1.03, filter: 'blur(5px)' }
              : { opacity: 1, scale: 1, filter: 'blur(0px)' }
          }
          exit={{ opacity: 0 }}
          transition={{ duration: 1.55, ease: [0.22, 1, 0.36, 1] }}
          className={`fixed inset-0 z-50 flex items-center justify-center linen-paper overflow-hidden select-none ${
            stage === 'fading' ? 'pointer-events-none' : ''
          }`}
          aria-label="Animação de abertura do convite"
        >
          {/* Subtle White Rose Backdrop Harmony */}
          <img
            src="/assets/aistudio/Beautiful_White_Rose_Wallpaper____1__f6a9f174.jpg"
            alt=""
            aria-hidden="true"
            referrerPolicy="no-referrer"
            className="md:hidden absolute inset-0 w-full h-full object-cover object-center opacity-40 pointer-events-none"
          />
          <div className="hidden md:block absolute inset-0 opacity-40 pointer-events-none" aria-hidden="true">
            <img
              src="/assets/aistudio/Beautiful_White_Rose_Wallpaper____1__f6a9f174.jpg"
              alt=""
              referrerPolicy="no-referrer"
              className="absolute inset-y-0 left-0 w-[max(38vw,736px)] h-full object-cover object-[center_20%] -scale-x-100"
            />
            <img
              src="/assets/aistudio/Beautiful_White_Rose_Wallpaper____1__f6a9f174.jpg"
              alt=""
              referrerPolicy="no-referrer"
              className="bg-rose-feather-right absolute inset-y-0 right-0 w-[max(38vw,736px)] h-full object-cover object-[center_82%] -scale-x-100"
            />
            <img
              src="/assets/aistudio/Beautiful_White_Rose_Wallpaper____1__f6a9f174.jpg"
              alt=""
              referrerPolicy="no-referrer"
              className="bg-rose-feather-center absolute inset-y-0 left-1/2 -translate-x-1/2 w-[max(38vw,736px)] h-full object-cover object-center"
            />
          </div>

          {/* Ambient warm parchment vignette */}
          <div
            className="absolute inset-0 pointer-events-none"
            style={{
              background:
                'radial-gradient(circle at 50% 45%, rgba(255,252,245,0.58) 0%, rgba(235,227,208,0.68) 100%)',
            }}
            aria-hidden="true"
          />

          {/* Subtle gold viewport frame lining */}
          <div
            className="absolute inset-3 sm:inset-5 border border-[#C1A266]/45 pointer-events-none"
            aria-hidden="true"
          />

          {/* Quiet skip action in top-right */}
          <button
            type="button"
            onClick={handleSkip}
            className="absolute top-6 right-7 z-50 text-[11px] uppercase tracking-[0.22em] text-[#434B2D]/75 hover:text-[#353C23] border-b border-[#B99756]/55 hover:border-[#434B2D] pb-0.5 transition-colors cursor-pointer"
          >
            Pular
          </button>

          <AnimatePresence mode="wait">
            {/* STAGE 1 & 2: Warm Ivory & Gold Stationery Envelope -> Tap Wax Seal -> Card Rises */}
            {(stage === 'sealed' || stage === 'opening' || stage === 'fading') && (
              <motion.div
                key="stage-envelope"
                initial={{ opacity: 0, scale: 0.96 }}
                animate={
                  stage === 'fading'
                    ? { opacity: 0, scale: 1.02, y: -10 }
                    : { opacity: 1, scale: 1, y: 0 }
                }
                transition={{
                  duration: stage === 'fading' ? 1.5 : 0.85,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className="relative z-10 w-full max-w-[350px] sm:max-w-[420px] px-4 flex flex-col items-center"
              >
                <div
                  className="relative w-full aspect-[3/4] max-h-[540px]"
                  style={{ perspective: '1400px' }}
                >
                  {/* Envelope Interior in Warm Cotton Ivory & Champagne-Gold */}
                  <div className="absolute inset-0 rounded-2xl bg-[#EFE7D5] border border-[#C1A266]/70 shadow-[0_28px_65px_rgba(67,75,45,0.22)] overflow-hidden">
                    <svg
                      viewBox="0 0 360 480"
                      fill="none"
                      xmlns="http://www.w3.org/2000/svg"
                      className="absolute inset-0 w-full h-full"
                      preserveAspectRatio="none"
                    >
                      <defs>
                        <linearGradient id="ivoryLinerBg" x1="180" y1="0" x2="180" y2="260" gradientUnits="userSpaceOnUse">
                          <stop offset="0%" stopColor="#FAF6EC" />
                          <stop offset="100%" stopColor="#E9DEC8" />
                        </linearGradient>
                      </defs>
                      <rect x="8" y="8" width="344" height="260" rx="10" fill="url(#ivoryLinerBg)" stroke="#C1A266" strokeOpacity="0.45" strokeWidth="1" />
                      <g stroke="#B99756" strokeOpacity="0.55" strokeWidth="1" strokeLinecap="round">
                        <path d="M 180 28 C 145 28, 118 46, 98 74" />
                        <path d="M 180 28 C 215 28, 242 46, 262 74" />
                        <ellipse cx="140" cy="40" rx="10" ry="4" transform="rotate(-18 140 40)" />
                        <ellipse cx="220" cy="40" rx="10" ry="4" transform="rotate(18 220 40)" />
                        <ellipse cx="116" cy="58" rx="9" ry="4" transform="rotate(-38 116 58)" />
                        <ellipse cx="244" cy="58" rx="9" ry="4" transform="rotate(38 244 58)" />
                        <circle cx="180" cy="28" r="3" fill="#C1A266" />
                      </g>
                    </svg>
                  </div>

                  {/* Rising Framed Ivory Card inside the Envelope */}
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
                      duration: 1.5,
                      delay: stage === 'opening' ? 0.68 : 0,
                      ease: [0.22, 1, 0.36, 1],
                    }}
                    className="absolute inset-x-4 top-5 bottom-8 z-20 rounded-xl linen-paper text-[#3C422B] border border-[#C1A266] shadow-xl px-5 py-7 flex flex-col items-center justify-between text-center overflow-hidden"
                  >
                    <WhiteRoseCornerSpray
                      position="top-left"
                      className="absolute top-0 left-0 w-24 sm:w-36"
                    />
                    <WhiteRoseCornerSpray
                      position="bottom-right"
                      className="absolute bottom-0 right-0 w-24 sm:w-36"
                    />

                    <p className="relative z-10 text-[10px] italic text-[#5E6548] max-w-[148px] sm:max-w-[165px] ml-auto text-right leading-snug">
                      &ldquo;Acima de tudo, porém, revistam-se do amor...&rdquo;
                    </p>

                    <div className="relative z-10 my-auto flex flex-col items-center">
                      <p className="text-[10px] uppercase tracking-[0.28em] text-[#A8884B] font-medium">
                        Casamento
                      </p>
                      <GoldHeartDivider className="my-2 w-36" />
                      <h2 className="font-script text-[2.45rem] sm:text-5xl text-[#434B2D] leading-[1.05]">
                        Francieli &amp; Ryan
                      </h2>
                      <p className="mt-3 text-[11px] uppercase tracking-[0.22em] text-[#434B2D] tabular-nums">
                        Sábado · 06 | 02 | 2027 · 18:30h
                      </p>
                      <p className="mt-1 text-[10px] uppercase tracking-[0.2em] text-[#656C50]">
                        Igreja Gideões da Fé
                      </p>
                    </div>

                    <OliveLeafSprig className="relative z-10 w-16 opacity-85" />
                  </motion.div>

                  {/* Cotton Ivory Side & Bottom Envelope Flaps with Champagne-Gold Piping */}
                  <svg
                    viewBox="0 0 360 480"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                    className="absolute inset-0 w-full h-full z-[25] pointer-events-none rounded-2xl overflow-hidden"
                    preserveAspectRatio="none"
                  >
                    <defs>
                      <linearGradient id="ivoryLeftFlap" x1="0" y1="0" x2="180" y2="300" gradientUnits="userSpaceOnUse">
                        <stop offset="0%" stopColor="#EFE7D5" />
                        <stop offset="100%" stopColor="#E3D8C1" />
                      </linearGradient>
                      <linearGradient id="ivoryRightFlap" x1="360" y1="0" x2="180" y2="300" gradientUnits="userSpaceOnUse">
                        <stop offset="0%" stopColor="#ECE3D0" />
                        <stop offset="100%" stopColor="#DFD3BA" />
                      </linearGradient>
                      <linearGradient id="ivoryBottomFlap" x1="180" y1="220" x2="180" y2="480" gradientUnits="userSpaceOnUse">
                        <stop offset="0%" stopColor="#F6F0E3" />
                        <stop offset="55%" stopColor="#EDE4D2" />
                        <stop offset="100%" stopColor="#E1D6BE" />
                      </linearGradient>
                      <linearGradient id="goldBorderStroke" x1="0" y1="0" x2="360" y2="480" gradientUnits="userSpaceOnUse">
                        <stop offset="0%" stopColor="#DFC488" />
                        <stop offset="50%" stopColor="#C1A266" />
                        <stop offset="100%" stopColor="#A68649" />
                      </linearGradient>
                      <filter id="ivoryFlapShadow" x="-10%" y="-10%" width="120%" height="120%">
                        <feDropShadow dx="0" dy="-3" stdDeviation="6" floodColor="#434B2D" floodOpacity="0.16" />
                      </filter>
                    </defs>

                    <path
                      d="M 0 0 L 188 250 L 0 480 Z"
                      fill="url(#ivoryLeftFlap)"
                      stroke="url(#goldBorderStroke)"
                      strokeOpacity="0.55"
                      strokeWidth="1.1"
                    />
                    <path
                      d="M 360 0 L 172 250 L 360 480 Z"
                      fill="url(#ivoryRightFlap)"
                      stroke="url(#goldBorderStroke)"
                      strokeOpacity="0.5"
                      strokeWidth="1.1"
                    />

                    <g filter="url(#ivoryFlapShadow)">
                      <path
                        d="M 0 480 L 152 248 Q 180 218 208 248 L 360 480 Z"
                        fill="url(#ivoryBottomFlap)"
                        stroke="url(#goldBorderStroke)"
                        strokeOpacity="0.72"
                        strokeWidth="1.25"
                      />
                      <path
                        d="M 14 474 L 158 258 Q 180 234 202 258 L 346 474"
                        fill="none"
                        stroke="url(#goldBorderStroke)"
                        strokeOpacity="0.52"
                        strokeWidth="0.9"
                      />
                    </g>

                    {/* Delicate gold botanical corner details on lower flap */}
                    <g stroke="url(#goldBorderStroke)" strokeOpacity="0.65" strokeWidth="1" strokeLinecap="round">
                      <path d="M 34 456 Q 58 432 86 446 C 74 452, 64 446, 68 438" />
                      <path d="M 326 456 Q 302 432 274 446 C 286 452, 296 446, 292 438" />
                      <circle cx="180" cy="442" r="2.4" fill="#C1A266" fillOpacity="0.65" />
                    </g>
                  </svg>

                  {/* Top Rounded Baronial Flap in Cotton Ivory with Gold Border */}
                  <motion.div
                    style={{ transformOrigin: 'top center', transformStyle: 'preserve-3d' }}
                    initial={{ rotateX: 0 }}
                    animate={
                      isSealBreaking
                        ? { rotateX: 175, opacity: 0.1 }
                        : { rotateX: 0, opacity: 1 }
                    }
                    transition={{
                      duration: 1.35,
                      delay: isSealBreaking ? 0.34 : 0,
                      ease: [0.22, 1, 0.36, 1],
                    }}
                    className="absolute inset-x-0 top-0 h-[58%] z-30 pointer-events-none"
                  >
                    <svg
                      viewBox="0 0 360 280"
                      fill="none"
                      xmlns="http://www.w3.org/2000/svg"
                      className="w-full h-full drop-shadow-[0_12px_20px_rgba(67,75,45,0.18)]"
                      preserveAspectRatio="none"
                    >
                      <defs>
                        <linearGradient id="ivoryTopFlap" x1="180" y1="0" x2="180" y2="270" gradientUnits="userSpaceOnUse">
                          <stop offset="0%" stopColor="#FAF7F0" />
                          <stop offset="72%" stopColor="#F2EBD9" />
                          <stop offset="100%" stopColor="#E6DBC4" />
                        </linearGradient>
                        <linearGradient id="ivoryTopGold" x1="0" y1="0" x2="360" y2="270" gradientUnits="userSpaceOnUse">
                          <stop offset="0%" stopColor="#DFC488" />
                          <stop offset="50%" stopColor="#C1A266" />
                          <stop offset="100%" stopColor="#A68649" />
                        </linearGradient>
                      </defs>
                      <path
                        d="M 0 0 L 360 0 L 210 240 Q 180 276 150 240 Z"
                        fill="url(#ivoryTopFlap)"
                        stroke="url(#ivoryTopGold)"
                        strokeOpacity="0.78"
                        strokeWidth="1.35"
                      />
                      <path
                        d="M 14 10 L 346 10 L 204 228 Q 180 258 156 228 Z"
                        fill="none"
                        stroke="url(#ivoryTopGold)"
                        strokeOpacity="0.58"
                        strokeWidth="0.95"
                      />
                      <g stroke="url(#ivoryTopGold)" strokeOpacity="0.65" strokeWidth="1" strokeLinecap="round">
                        <path d="M 180 126 C 165 112, 146 112, 136 122 C 148 128, 160 124, 166 118" />
                        <path d="M 180 126 C 195 112, 214 112, 224 122 C 212 128, 200 124, 194 118" />
                        <path d="M 180 112 L 184 118 L 180 124 L 176 118 Z" fill="#C1A266" fillOpacity="0.55" />
                      </g>
                    </svg>
                  </motion.div>

                  {/* Pressed Olive Sprig tucked beneath the Wax Seal */}
                  <motion.div
                    initial={{ opacity: 0, rotate: -10, scale: 0.92 }}
                    animate={
                      isSealBreaking
                        ? { opacity: 0, x: 24, y: -22, rotate: 14, scale: 1.04 }
                        : { opacity: 1, x: 0, y: 0, rotate: 0, scale: 1 }
                    }
                    transition={{
                      duration: 0.72,
                      delay: isSealBreaking ? 0.24 : 0,
                      ease: [0.16, 1, 0.3, 1],
                    }}
                    className="absolute left-1/2 top-[48%] -translate-x-[36%] -translate-y-[58%] z-[35] pointer-events-none"
                  >
                    <PressedEnvelopeSprig />
                  </motion.div>

                  {/* Centered Champagne-Gold Wax Seal (Tap/Click Only) */}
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
                    animate={{ opacity: 0.9 }}
                    transition={{ duration: 0.5 }}
                    className="mt-5 text-[11px] uppercase tracking-[0.24em] text-[#434B2D]"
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
