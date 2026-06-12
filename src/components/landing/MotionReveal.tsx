import { motion, useReducedMotion, type HTMLMotionProps } from 'framer-motion';
import type { ReactNode } from 'react';

import { easeOut, fadeUp, viewportOnce } from '@/lib/motion';
import { cn } from '@/lib/utils';

type MotionRevealProps = HTMLMotionProps<'div'> & {
  children: ReactNode;
  delay?: number;
  className?: string;
};

export function MotionReveal({ children, delay = 0, className, ...props }: MotionRevealProps) {
  const reduceMotion = useReducedMotion();

  return (
    <motion.div
      initial={reduceMotion ? false : 'hidden'}
      whileInView="visible"
      viewport={viewportOnce}
      variants={fadeUp}
      transition={{ duration: 0.55, ease: easeOut, delay }}
      className={cn(className)}
      {...props}
    >
      {children}
    </motion.div>
  );
}
