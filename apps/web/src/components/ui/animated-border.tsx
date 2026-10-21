'use client';

import { cn } from '@acme/ui';
import { type ComponentProps, type Ref, useMemo } from 'react';
import { useInView } from '@/components/ui/animated-border-utils/use-in-view';

function mergeRefs<T>(...refs: (Ref<T> | undefined)[]) {
  return (node: T | null) => {
    for (const ref of refs) {
      if (typeof ref === 'function') ref(node);
      else if (ref) ref.current = node;
    }
  };
}

export interface AnimatedBorderProps extends ComponentProps<'div'> {
  duration?: number;
  color?: string;
  width?: number;
  contentClassName?: string;
}

export const AnimatedBorder = ({
  duration = 6,
  color = 'var(--color-primary-signal)',
  width = 1,
  className,
  contentClassName,
  style,
  children,
  ref,
  ...props
}: AnimatedBorderProps) => {
  const [observe, inView] = useInView<HTMLDivElement>({ rootMargin: '100px' });
  const mergedRef = useMemo(() => mergeRefs(ref, observe), [ref, observe]);

  return (
    <div
      ref={mergedRef}
      data-slot="animated-border"
      className={cn('relative isolate overflow-hidden rounded-2xl', className)}
      style={{ padding: width, ...style }}
      {...props}
    >
      <span
        aria-hidden="true"
        data-slot="animated-border-light"
        className="pointer-events-none absolute top-1/2 left-1/2 mt-[-100%] ml-[-100%] aspect-square w-[200%] animate-[spin_6s_linear_infinite] motion-reduce:animate-none"
        style={{
          background: `conic-gradient(from 0deg, transparent 0 62%, ${color} 82%, transparent 96%)`,
          animationDuration: `${duration}s`,
          animationPlayState: inView ? 'running' : 'paused',
        }}
      />
      <div
        data-slot="animated-border-content"
        className={cn('relative h-full rounded-[inherit]', contentClassName)}
      >
        {children}
      </div>
    </div>
  );
};
