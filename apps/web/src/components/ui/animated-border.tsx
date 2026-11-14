'use client';

import { useReducedMotion } from 'motion/react';
import { type ComponentProps, type Ref, useEffect, useMemo, useRef, useState } from 'react';
import { cn } from './cn';

const useInView = <T extends Element>(options?: IntersectionObserverInit) => {
  const ref = useRef<T>(null);
  const [inView, setInView] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const observer = new IntersectionObserver(([entry]) => {
      setInView(entry ? entry.isIntersecting : false);
    }, options);

    observer.observe(el);

    return () => observer.disconnect();
  }, [options]);

  return [ref, inView] as const;
};

const mergeRefs = <T,>(...refs: (Ref<T> | undefined)[]) => {
  return (node: T | null) => {
    for (const ref of refs) {
      if (typeof ref === 'function') ref(node);
      else if (ref) ref.current = node;
    }
  };
};

export interface AnimatedBorderProps extends ComponentProps<'div'> {
  duration?: number;
  color?: string;
  width?: number;
  contentClassName?: string;
}

export const AnimatedBorder = ({
  duration = 6,
  color = '#ffffff',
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
  const shouldReduceMotion = Boolean(useReducedMotion());

  return (
    <div
      ref={mergedRef}
      data-slot="animated-border"
      className={cn(
        'group relative isolate overflow-hidden rounded-2xl bg-border-subtle/50 transition-all duration-300 hover:-translate-y-0.5 hover:shadow-[0_0_28px_rgba(46,91,255,0.18)]',
        className,
      )}
      style={{ padding: width, ...style }}
      {...props}
    >
      {!shouldReduceMotion && (
        <span
          aria-hidden="true"
          data-slot="animated-border-light"
          className="pointer-events-none absolute top-1/2 left-1/2 mt-[-100%] ml-[-100%] aspect-square w-[200%] animate-spin opacity-0 transition-opacity duration-500 group-hover:opacity-100"
          style={{
            background: `conic-gradient(from 0deg, transparent 0 60%, ${color} 80%, transparent 95%)`,
            animationDuration: `${duration}s`,
            animationPlayState: inView ? 'running' : 'paused',
          }}
        />
      )}
      <div
        data-slot="animated-border-content"
        className={cn(
          'relative h-full rounded-[calc(1rem-1px)] bg-black text-text-high',
          contentClassName,
        )}
      >
        {children}
      </div>
    </div>
  );
};
