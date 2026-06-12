import { useEffect, useState } from 'react';

import {
  EAR_STAGGER_MS,
  LOGO_HOLD_MS,
  POMPO_LOGO_ASPECT,
  POMPO_LOGO_EAR_LAYOUT,
} from '@/constants/pompoBrand';
import { cn } from '@/lib/utils';

type EarKey = keyof typeof POMPO_LOGO_EAR_LAYOUT;

type PompoAnimatedLogoProps = {
  height?: number;
  className?: string;
};

function PompoEarMark({
  side,
  logoWidth,
  logoHeight,
  play,
  delayMs,
}: {
  side: EarKey;
  logoWidth: number;
  logoHeight: number;
  play: boolean;
  delayMs: number;
}) {
  const layout = POMPO_LOGO_EAR_LAYOUT[side];
  const earW = logoWidth * layout.w;
  const earH = logoHeight * layout.h;
  const left = logoWidth * layout.cx - earW / 2;
  const top = logoHeight * layout.cy - earH / 2;
  const src =
    side === 'left'
      ? '/assets/pompo-logo-ear-left.png'
      : '/assets/pompo-logo-ear-right.png';

  return (
    <img
      src={src}
      alt=""
      aria-hidden
      className={cn(
        'pointer-events-none absolute object-contain',
        play && 'animate-pompo-ear-enter'
      )}
      style={{
        left,
        top,
        width: earW,
        height: earH,
        opacity: play ? undefined : 0,
        animationDelay: play ? `${delayMs}ms` : undefined,
        filter: 'brightness(0)',
      }}
    />
  );
}

/**
 * Wordmark Pompo animé — même assets et timing que `PompoSplashLogo` dans l'app.
 */
export function PompoAnimatedLogo({ height = 56, className }: PompoAnimatedLogoProps) {
  const [animateEars, setAnimateEars] = useState(false);
  const width = height * POMPO_LOGO_ASPECT;

  useEffect(() => {
    const timer = window.setTimeout(() => setAnimateEars(true), LOGO_HOLD_MS);
    return () => window.clearTimeout(timer);
  }, []);

  return (
    <div
      className={cn('relative shrink-0', className)}
      style={{ width, height }}
      aria-hidden
    >
      <img
        src="/assets/pompo-logo-splash-base.png"
        alt=""
        className="absolute inset-0 h-full w-full animate-pompo-logo-enter object-contain"
        style={{ filter: 'brightness(0)' }}
      />
      <PompoEarMark
        side="left"
        logoWidth={width}
        logoHeight={height}
        play={animateEars}
        delayMs={0}
      />
      <PompoEarMark
        side="right"
        logoWidth={width}
        logoHeight={height}
        play={animateEars}
        delayMs={EAR_STAGGER_MS}
      />
    </div>
  );
}
