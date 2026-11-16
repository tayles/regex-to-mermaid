import { domAnimation, LazyMotion, MotionConfig } from 'motion/react';
import * as m from 'motion/react-m';
import type { ReactNode } from 'react';

export interface MotionRootProps {
  children: ReactNode;
}

/**
 * Mount once per app: loads the lightweight animation feature set lazily and
 * honours the user's reduced-motion preference everywhere below it.
 */
export function MotionRoot({ children }: MotionRootProps) {
  return (
    <LazyMotion features={domAnimation} strict>
      <MotionConfig reducedMotion="user">{children}</MotionConfig>
    </LazyMotion>
  );
}

export interface FadeInProps {
  children: ReactNode;
  /** Seconds. */
  delay?: number;
  /** Pixels to travel upwards while fading. */
  y?: number;
  className?: string;
  as?: 'div' | 'section' | 'li';
}

/** Fade + rise entrance. Uses the slim `m` component so it tree-shakes well. */
export function FadeIn({ children, delay = 0, y = 8, className, as = 'div' }: FadeInProps) {
  const Component = as === 'section' ? m.section : as === 'li' ? m.li : m.div;
  return (
    <Component
      initial={{ opacity: 0, y }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.35, delay, ease: 'easeOut' }}
      className={className}
    >
      {children}
    </Component>
  );
}
