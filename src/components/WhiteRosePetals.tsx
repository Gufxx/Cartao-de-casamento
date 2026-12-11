import React from 'react';

interface PetalSpec {
  id: number;
  variant: 0 | 1 | 2 | 3;
  positionClass: string;
  sizeClass: string;
  animationClass: string;
  opacityClass: string;
  desktopOnly?: boolean;
}

const PETALS: PetalSpec[] = [
  {
    id: 1,
    variant: 0,
    positionClass: 'left-[4%]',
    sizeClass: 'w-5 h-6',
    animationClass: 'animate-[petalGlideRight_15s_ease-in-out_-2s_infinite]',
    opacityClass: 'opacity-85',
  },
  {
    id: 2,
    variant: 1,
    positionClass: 'left-[11%]',
    sizeClass: 'w-4 h-5',
    animationClass: 'animate-[petalGlideLeft_18s_ease-in-out_-9s_infinite]',
    opacityClass: 'opacity-75',
  },
  {
    id: 3,
    variant: 2,
    positionClass: 'left-[18%]',
    sizeClass: 'w-6 h-7',
    animationClass: 'animate-[petalGlideRight_21s_ease-in-out_-14s_infinite]',
    opacityClass: 'opacity-80',
    desktopOnly: true,
  },
  {
    id: 4,
    variant: 3,
    positionClass: 'left-[25%]',
    sizeClass: 'w-4 h-5',
    animationClass: 'animate-[petalGlideLeft_16s_ease-in-out_-5s_infinite]',
    opacityClass: 'opacity-70',
  },
  {
    id: 5,
    variant: 0,
    positionClass: 'left-[33%]',
    sizeClass: 'w-5 h-6',
    animationClass: 'animate-[petalGlideRight_19s_ease-in-out_-11s_infinite]',
    opacityClass: 'opacity-75',
    desktopOnly: true,
  },
  {
    id: 6,
    variant: 1,
    positionClass: 'left-[41%]',
    sizeClass: 'w-3.5 h-4',
    animationClass: 'animate-[petalGlideLeft_14s_ease-in-out_-3s_infinite]',
    opacityClass: 'opacity-65',
  },
  {
    id: 7,
    variant: 2,
    positionClass: 'left-[49%]',
    sizeClass: 'w-5 h-6',
    animationClass: 'animate-[petalGlideRight_22s_ease-in-out_-16s_infinite]',
    opacityClass: 'opacity-75',
  },
  {
    id: 8,
    variant: 3,
    positionClass: 'left-[57%]',
    sizeClass: 'w-4 h-5',
    animationClass: 'animate-[petalGlideLeft_17s_ease-in-out_-7s_infinite]',
    opacityClass: 'opacity-70',
    desktopOnly: true,
  },
  {
    id: 9,
    variant: 0,
    positionClass: 'left-[64%]',
    sizeClass: 'w-6 h-7',
    animationClass: 'animate-[petalGlideRight_20s_ease-in-out_-13s_infinite]',
    opacityClass: 'opacity-85',
  },
  {
    id: 10,
    variant: 1,
    positionClass: 'left-[72%]',
    sizeClass: 'w-5 h-6',
    animationClass: 'animate-[petalGlideLeft_15s_ease-in-out_-1s_infinite]',
    opacityClass: 'opacity-80',
  },
  {
    id: 11,
    variant: 2,
    positionClass: 'left-[79%]',
    sizeClass: 'w-4 h-5',
    animationClass: 'animate-[petalGlideRight_18s_ease-in-out_-8s_infinite]',
    opacityClass: 'opacity-75',
    desktopOnly: true,
  },
  {
    id: 12,
    variant: 3,
    positionClass: 'left-[86%]',
    sizeClass: 'w-5 h-6',
    animationClass: 'animate-[petalGlideLeft_21s_ease-in-out_-15s_infinite]',
    opacityClass: 'opacity-85',
  },
  {
    id: 13,
    variant: 0,
    positionClass: 'left-[92%]',
    sizeClass: 'w-4 h-5',
    animationClass: 'animate-[petalGlideLeft_16s_ease-in-out_-4s_infinite]',
    opacityClass: 'opacity-80',
  },
  {
    id: 14,
    variant: 2,
    positionClass: 'left-[8%]',
    sizeClass: 'w-5 h-6',
    animationClass: 'animate-[petalGlideRight_23s_ease-in-out_-18s_infinite]',
    opacityClass: 'opacity-70',
    desktopOnly: true,
  },
  {
    id: 15,
    variant: 1,
    positionClass: 'left-[68%]',
    sizeClass: 'w-3.5 h-4',
    animationClass: 'animate-[petalGlideRight_14s_ease-in-out_-6s_infinite]',
    opacityClass: 'opacity-70',
  },
  {
    id: 16,
    variant: 3,
    positionClass: 'left-[84%]',
    sizeClass: 'w-6 h-7',
    animationClass: 'animate-[petalGlideLeft_19s_ease-in-out_-12s_infinite]',
    opacityClass: 'opacity-80',
    desktopOnly: true,
  },
  {
    id: 17,
    variant: 0,
    positionClass: 'left-[2%]',
    sizeClass: 'w-4 h-5',
    animationClass: 'animate-[petalGlideRight_17s_ease-in-out_-10s_infinite]',
    opacityClass: 'opacity-85',
  },
  {
    id: 18,
    variant: 2,
    positionClass: 'left-[15%]',
    sizeClass: 'w-5 h-6',
    animationClass: 'animate-[petalGlideLeft_20s_ease-in-out_-6s_infinite]',
    opacityClass: 'opacity-80',
  },
  {
    id: 19,
    variant: 1,
    positionClass: 'left-[29%]',
    sizeClass: 'w-6 h-7',
    animationClass: 'animate-[petalGlideRight_16s_ease-in-out_-1s_infinite]',
    opacityClass: 'opacity-80',
  },
  {
    id: 20,
    variant: 3,
    positionClass: 'left-[37%]',
    sizeClass: 'w-4 h-5',
    animationClass: 'animate-[petalGlideLeft_22s_ease-in-out_-17s_infinite]',
    opacityClass: 'opacity-75',
    desktopOnly: true,
  },
  {
    id: 21,
    variant: 0,
    positionClass: 'left-[45%]',
    sizeClass: 'w-5 h-6',
    animationClass: 'animate-[petalGlideLeft_18s_ease-in-out_-13s_infinite]',
    opacityClass: 'opacity-80',
  },
  {
    id: 22,
    variant: 2,
    positionClass: 'left-[53%]',
    sizeClass: 'w-4 h-5',
    animationClass: 'animate-[petalGlideRight_15s_ease-in-out_-4s_infinite]',
    opacityClass: 'opacity-75',
  },
  {
    id: 23,
    variant: 1,
    positionClass: 'left-[61%]',
    sizeClass: 'w-6 h-7',
    animationClass: 'animate-[petalGlideLeft_23s_ease-in-out_-19s_infinite]',
    opacityClass: 'opacity-85',
    desktopOnly: true,
  },
  {
    id: 24,
    variant: 3,
    positionClass: 'left-[75%]',
    sizeClass: 'w-5 h-6',
    animationClass: 'animate-[petalGlideRight_19s_ease-in-out_-9s_infinite]',
    opacityClass: 'opacity-85',
  },
  {
    id: 25,
    variant: 0,
    positionClass: 'left-[89%]',
    sizeClass: 'w-4 h-5',
    animationClass: 'animate-[petalGlideLeft_14s_ease-in-out_-7s_infinite]',
    opacityClass: 'opacity-80',
    desktopOnly: true,
  },
  {
    id: 26,
    variant: 2,
    positionClass: 'left-[95%]',
    sizeClass: 'w-5 h-6',
    animationClass: 'animate-[petalGlideLeft_17s_ease-in-out_-11s_infinite]',
    opacityClass: 'opacity-85',
  },
];

const PetalShape: React.FC<{ variant: 0 | 1 | 2 | 3; gradId: string; className?: string }> = ({
  variant,
  gradId,
  className = '',
}) => {
  if (variant === 0) {
    return (
      <svg viewBox="0 0 36 44" fill="none" xmlns="http://www.w3.org/2000/svg" className={className} aria-hidden="true">
        <defs>
          <linearGradient id={gradId} x1="8" y1="4" x2="28" y2="40" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#FFFFFF" />
            <stop offset="58%" stopColor="#FCF8EE" />
            <stop offset="100%" stopColor="#EADEC4" />
          </linearGradient>
        </defs>
        <path
          d="M 18 40 C 8 36, 3 24, 5 13 C 7 5, 13 3, 18 7 C 23 3, 30 5, 31 14 C 33 24, 27 36, 18 40 Z"
          fill={`url(#${gradId})`}
          stroke="#C1A266"
          strokeOpacity="0.34"
          strokeWidth="0.7"
        />
        <path
          d="M 18 37 C 16 27, 15 18, 17 10"
          stroke="#DFCFAF"
          strokeOpacity="0.45"
          strokeWidth="0.65"
          strokeLinecap="round"
        />
      </svg>
    );
  }

  if (variant === 1) {
    return (
      <svg viewBox="0 0 36 44" fill="none" xmlns="http://www.w3.org/2000/svg" className={className} aria-hidden="true">
        <defs>
          <linearGradient id={gradId} x1="6" y1="6" x2="30" y2="38" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#FFFFFF" />
            <stop offset="65%" stopColor="#F9F3E4" />
            <stop offset="100%" stopColor="#E6D8B9" />
          </linearGradient>
        </defs>
        <path
          d="M 15 40 C 6 33, 4 20, 10 10 C 14 4, 22 3, 27 9 C 33 17, 31 31, 21 38 C 19 40, 17 41, 15 40 Z"
          fill={`url(#${gradId})`}
          stroke="#C1A266"
          strokeOpacity="0.3"
          strokeWidth="0.7"
        />
      </svg>
    );
  }

  if (variant === 2) {
    return (
      <svg viewBox="0 0 36 44" fill="none" xmlns="http://www.w3.org/2000/svg" className={className} aria-hidden="true">
        <defs>
          <linearGradient id={gradId} x1="18" y1="4" x2="18" y2="40" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#FFFFFF" />
            <stop offset="62%" stopColor="#FAF4E6" />
            <stop offset="100%" stopColor="#E9DCBE" />
          </linearGradient>
        </defs>
        <path
          d="M 18 41 C 10 38, 4 28, 7 16 C 9 8, 17 4, 24 6 C 31 9, 32 21, 27 32 C 24 38, 21 41, 18 41 Z"
          fill={`url(#${gradId})`}
          stroke="#C1A266"
          strokeOpacity="0.32"
          strokeWidth="0.7"
        />
        <path
          d="M 12 15 C 15 11, 21 10, 25 13"
          stroke="#FFFFFF"
          strokeOpacity="0.85"
          strokeWidth="1.1"
          strokeLinecap="round"
        />
      </svg>
    );
  }

  return (
    <svg viewBox="0 0 36 44" fill="none" xmlns="http://www.w3.org/2000/svg" className={className} aria-hidden="true">
      <defs>
        <linearGradient id={gradId} x1="28" y1="6" x2="8" y2="38" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#FFFFFF" />
          <stop offset="60%" stopColor="#FBF6E9" />
          <stop offset="100%" stopColor="#E7D9BA" />
        </linearGradient>
      </defs>
      <path
        d="M 20 39 C 10 35, 6 24, 9 13 C 12 5, 22 4, 28 11 C 32 18, 30 30, 23 37 C 22 39, 21 39, 20 39 Z"
        fill={`url(#${gradId})`}
        stroke="#C1A266"
        strokeOpacity="0.32"
        strokeWidth="0.7"
      />
    </svg>
  );
};

export const WhiteRosePetals: React.FC<{ active?: boolean }> = ({ active = true }) => {
  return (
    <div
      aria-hidden="true"
      className={`petal-layer fixed inset-0 z-20 pointer-events-none overflow-hidden transition-opacity duration-1000 ${
        active ? 'opacity-100' : 'opacity-0'
      }`}
    >
      {PETALS.map((petal) => (
        <div
          key={petal.id}
          className={`absolute -top-12 will-change-transform ${petal.positionClass} ${petal.animationClass} ${
            petal.desktopOnly ? 'hidden sm:block' : ''
          }`}
        >
          <PetalShape
            variant={petal.variant}
            gradId={`white-petal-grad-${petal.id}`}
            className={`${petal.sizeClass} ${petal.opacityClass} drop-shadow-[0_4px_10px_rgba(67,75,45,0.22)]`}
          />
        </div>
      ))}
    </div>
  );
};
