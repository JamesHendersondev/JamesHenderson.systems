'use client';

import { domAnimation, LazyMotion, MotionConfig, type Variants } from 'motion/react';
import * as m from 'motion/react-m';
import type * as React from 'react';

export const MOTION_EASE = [0.22, 1, 0.36, 1] as const;

const VIEWPORT_CONFIG = {
  once: true,
  margin: '0px 0px -10% 0px',
} as const;

const STAGGER_VARIANTS: Variants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.08,
      delayChildren: 0.04,
    },
  },
};

const ITEM_VARIANTS = {
  fade: {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { duration: 0.4, ease: MOTION_EASE },
    },
  },
  rise: {
    hidden: { opacity: 0, y: 16 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.45, ease: MOTION_EASE },
    },
  },
  slide: {
    hidden: { opacity: 0, y: 12 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.4, ease: MOTION_EASE },
    },
  },
  grow: {
    hidden: { scaleX: 0 },
    visible: {
      scaleX: 1,
      transition: { duration: 0.5, ease: MOTION_EASE, delay: 0.15 },
    },
  },
} satisfies Record<string, Variants>;

export type StaggerVariant = keyof typeof ITEM_VARIANTS;

export interface MotionProviderProps {
  readonly children: React.ReactNode;
}

export const MotionProvider = ({ children }: MotionProviderProps) => {
  return (
    <MotionConfig reducedMotion="user">
      <LazyMotion features={domAnimation} strict>
        {children}
      </LazyMotion>
    </MotionConfig>
  );
};

export interface RevealProps {
  readonly children: React.ReactNode;
  readonly className?: string;
  readonly delay?: number;
  readonly y?: number;
  readonly decorative?: boolean;
}

export const Reveal = ({ children, className, delay = 0, y = 16, decorative }: RevealProps) => {
  return (
    <m.div
      className={className}
      aria-hidden={decorative ? true : undefined}
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={VIEWPORT_CONFIG}
      transition={{ duration: 0.45, ease: MOTION_EASE, delay }}
    >
      {children}
    </m.div>
  );
};

export interface StaggerProps {
  readonly children: React.ReactNode;
  readonly className?: string;
  readonly trigger?: 'mount' | 'view';
}

export const Stagger = ({ children, className, trigger = 'view' }: StaggerProps) => {
  return (
    <m.div
      className={className}
      variants={STAGGER_VARIANTS}
      initial="hidden"
      animate={trigger === 'mount' ? 'visible' : undefined}
      whileInView={trigger === 'view' ? 'visible' : undefined}
      viewport={VIEWPORT_CONFIG}
    >
      {children}
    </m.div>
  );
};

export interface StaggerItemProps {
  readonly children: React.ReactNode;
  readonly className?: string;
  readonly variant?: StaggerVariant;
}

export const StaggerItem = ({ children, className, variant = 'rise' }: StaggerItemProps) => {
  return (
    <m.div className={className} variants={ITEM_VARIANTS[variant]}>
      {children}
    </m.div>
  );
};
