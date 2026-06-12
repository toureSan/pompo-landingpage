import { motion, useReducedMotion } from 'framer-motion';

import { cn } from '@/lib/utils';

type StoreBadgesProps = {
  className?: string;
};

function AppleIcon() {
  return (
    <svg viewBox="0 0 24 24" className="h-6 w-6 shrink-0 fill-white sm:h-7 sm:w-7" aria-hidden>
      <path d="M18.71 19.5c-.83 1.24-1.71 2.45-3.05 2.47-1.34.03-1.77-.79-3.29-.79-1.53 0-2 .77-3.27.82-1.31.05-2.3-1.32-3.14-2.53C4.25 17 2.94 12.45 4.7 9.39c.87-1.52 2.43-2.48 4.12-2.51 1.28-.02 2.5.87 3.29.87.78 0 2.26-1.07 3.8-.91.65.03 2.47.26 3.63 1.98-.09.06-2.17 1.28-2.15 3.81.03 3.02 2.65 4.03 2.68 4.04-.03.07-.42 1.44-1.38 2.83M13 3.5c.73-.83 1.94-1.46 2.94-1.5.13 1.17-.34 2.35-1.04 3.19-.69.85-1.83 1.51-2.95 1.42-.15-1.15.41-2.35 1.05-3.11z" />
    </svg>
  );
}

function GooglePlayIcon() {
  return (
    <svg viewBox="0 0 24 24" className="h-6 w-6 shrink-0 sm:h-7 sm:w-7" aria-hidden>
      <path fill="#00D0FF" d="M3.6 1.8c-.3.2-.5.6-.5 1v18.4c0 .4.2.8.5 1l.1.1 10.3-10.3v-.2L3.7 1.7l-.1.1z" />
      <path fill="#00F076" d="M16.2 14.9 5.5 20.9l8.7-8.7-8.7-8.7 10.7 6z" />
      <path fill="#FF3A44" d="M16.2 14.9 20.8 17.6c.7.4.7 1.4 0 1.8l-4.6 2.7-5.7-5.7z" />
      <path fill="#FFB300" d="M16.2 9.1 5.5 3.1l10.7 6 4.6-2.7c.7-.4.7-1.4 0-1.8z" />
    </svg>
  );
}

export function StoreBadges({ className }: StoreBadgesProps) {
  const reduceMotion = useReducedMotion();

  return (
    <div className={cn('flex flex-col items-stretch gap-3 min-[480px]:flex-row min-[480px]:flex-wrap min-[480px]:items-center', className)}>
      <motion.a
        href="#"
        className="inline-flex h-11 flex-1 items-center justify-center gap-2 rounded-xl bg-black px-3 text-white transition hover:bg-neutral-900 min-[480px]:h-12 min-[480px]:flex-none min-[480px]:justify-start min-[480px]:px-4"
        aria-label="Télécharger sur l'App Store"
        whileHover={reduceMotion ? undefined : { scale: 1.04, y: -2 }}
        whileTap={reduceMotion ? undefined : { scale: 0.97 }}
        transition={{ type: 'spring', stiffness: 400, damping: 20 }}
      >
        <AppleIcon />
        <span className="flex flex-col leading-tight text-left">
          <span className="text-[9px] sm:text-[10px]">Télécharger sur l&apos;</span>
          <span className="text-xs font-semibold sm:text-sm">App Store</span>
        </span>
      </motion.a>
      <motion.a
        href="#"
        className="inline-flex h-11 flex-1 items-center justify-center gap-2 rounded-xl bg-black px-3 text-white transition hover:bg-neutral-900 min-[480px]:h-12 min-[480px]:flex-none min-[480px]:justify-start min-[480px]:px-4"
        aria-label="Disponible sur Google Play"
        whileHover={reduceMotion ? undefined : { scale: 1.04, y: -2 }}
        whileTap={reduceMotion ? undefined : { scale: 0.97 }}
        transition={{ type: 'spring', stiffness: 400, damping: 20 }}
      >
        <GooglePlayIcon />
        <span className="flex flex-col leading-tight text-left">
          <span className="text-[8px] font-medium uppercase tracking-wide sm:text-[9px]">
            Disponible sur
          </span>
          <span className="text-xs font-semibold sm:text-sm">Google Play</span>
        </span>
      </motion.a>
    </div>
  );
}
