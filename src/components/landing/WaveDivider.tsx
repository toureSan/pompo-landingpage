import { cn } from '@/lib/utils';

type WaveDividerProps = {
  className?: string;
  fill?: string;
};

/** Vague de transition entre deux sections (ex. blanc → pêche). */
export function WaveDivider({ className, fill = '#ffffff' }: WaveDividerProps) {
  return (
    <div className={cn('relative -mt-px w-full leading-none', className)}>
      <svg
        viewBox="0 0 1440 160"
        preserveAspectRatio="none"
        className="block h-12 w-full sm:h-16 md:h-20"
        aria-hidden
      >
        <path
          fill={fill}
          d="M0,96 C240,32 480,128 720,72 C960,16 1200,112 1440,64 L1440,160 L0,160 Z"
        />
      </svg>
    </div>
  );
}
