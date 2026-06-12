import { useState } from 'react';

import { cn } from '@/lib/utils';

type Icons8MapIconProps = {
  src: string;
  alt?: string;
  size?: number;
  className?: string;
  fallback?: string;
};

/**
 * Icône Icons8 3D — même pack que les marqueurs carte Pompo (`3d-fluency`).
 */
export function Icons8MapIcon({
  src,
  alt = '',
  size = 64,
  className,
  fallback = '✨',
}: Icons8MapIconProps) {
  const [failed, setFailed] = useState(false);

  if (!src || failed) {
    return (
      <span
        className={cn('inline-flex items-center justify-center leading-none', className)}
        style={{ width: size, height: size, fontSize: size * 0.7 }}
        aria-hidden={!alt}
      >
        {fallback}
      </span>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      width={size}
      height={size}
      className={cn('object-contain', className)}
      loading="lazy"
      decoding="async"
      onError={() => setFailed(true)}
    />
  );
}
