'use client';

import { cn } from '@acme/ui';
import { AnimatePresence, useReducedMotion } from 'motion/react';
import * as m from 'motion/react-m';
import { type ReactNode, useEffect, useRef, useState } from 'react';

const GLASS_GRADIENT = 'linear-gradient(to bottom, #ffffff 0%, #dcdce4 45%, #7b7b88 100%)';
const GLASS_SHEEN =
  'linear-gradient(120deg, transparent 38%, rgba(255,255,255,0.95) 50%, transparent 62%)';

export type CharacterMorphProps = {
  readonly texts: string[];
  readonly className?: string;
  readonly interval?: number;
  readonly staggerDelay?: number;
  readonly charDuration?: number;
  readonly glass?: boolean;
  readonly textured?: boolean;
};

export const CharacterMorph = ({
  texts,
  className,
  interval = 3500,
  staggerDelay = 0.03,
  charDuration = 0.5,
  glass = false,
  textured = false,
}: CharacterMorphProps) => {
  const [index, setIndex] = useState(0);
  const reduceMotion = useReducedMotion();
  const current = texts[index] ?? '';
  const maxLength = Math.max(...texts.map((t) => t.length));

  const seen: Record<string, number> = {};
  const chars = current.split('').map((char) => {
    seen[char] = (seen[char] ?? 0) + 1;
    return { char, id: `${index}-${char}-${seen[char]}` };
  });

  useEffect(() => {
    if (texts.length < 2 || reduceMotion) return;
    const timer = setInterval(() => setIndex((prev) => (prev + 1) % texts.length), interval);
    return () => clearInterval(timer);
  }, [interval, texts.length, reduceMotion]);

  return (
    <span className={cn('relative inline-flex whitespace-nowrap', className)}>
      <AnimatePresence mode="popLayout">
        {chars.map(({ char, id }, i) => (
          <m.span
            key={id}
            initial={{ opacity: 0, y: 20, filter: 'blur(8px)', rotateX: -90 }}
            animate={{ opacity: 1, y: 0, filter: 'blur(0px)', rotateX: 0 }}
            exit={{ opacity: 0, y: -20, filter: 'blur(8px)', rotateX: 90 }}
            transition={{
              duration: charDuration,
              delay: i * staggerDelay,
              ease: [0.215, 0.61, 0.355, 1],
            }}
            className="relative inline-grid"
            style={{ transformStyle: 'preserve-3d' }}
          >
            <span className="col-start-1 row-start-1">
              {glass ? (
                <m.span
                  className="inline-block bg-clip-text text-transparent"
                  style={{
                    backgroundImage: `${GLASS_SHEEN}, ${GLASS_GRADIENT}`,
                    backgroundSize: '250% 100%, 100% 100%',
                    backgroundRepeat: 'no-repeat',
                    WebkitBackgroundClip: 'text',
                  }}
                  initial={{ backgroundPosition: '150% 0, 0 0' }}
                  animate={
                    reduceMotion
                      ? undefined
                      : { backgroundPosition: ['150% 0, 0 0', '-50% 0, 0 0'] }
                  }
                  transition={{
                    duration: 1.6,
                    delay: 1.2 + i * 0.07,
                    ease: 'easeInOut',
                    repeat: Number.POSITIVE_INFINITY,
                    repeatDelay: 3.4,
                  }}
                >
                  {char === ' ' ? '\u00A0' : char}
                </m.span>
              ) : char === ' ' ? (
                '\u00A0'
              ) : (
                char
              )}
            </span>
            {textured && (
              <span
                aria-hidden="true"
                className="pointer-events-none col-start-1 row-start-1 bg-[url('/images/NoiseAndTexture.svg')] bg-repeat bg-clip-text text-transparent opacity-20 [-webkit-background-clip:text]"
              >
                {char === ' ' ? '\u00A0' : char}
              </span>
            )}
          </m.span>
        ))}
      </AnimatePresence>
      <span className="invisible absolute" aria-hidden="true">
        {'M'.repeat(maxLength)}
      </span>
    </span>
  );
};

export type HighlightTextProps = {
  readonly children: ReactNode;
  readonly variant?: 'underline' | 'marker';
  readonly color?: string;
  readonly duration?: number;
  readonly delay?: number;
  readonly strokeWidth?: number;
  readonly glow?: boolean;
  readonly className?: string;
};

export const HighlightText = ({
  children,
  variant = 'underline',
  color = '#2E5BFF',
  duration = 0.8,
  delay = 0,
  strokeWidth = 2.5,
  glow = true,
  className,
}: HighlightTextProps) => {
  const ref = useRef<HTMLSpanElement>(null);
  const [visible, setVisible] = useState(false);
  const [size, setSize] = useState({ width: 0, height: 0 });

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const measure = () => setSize({ width: el.offsetWidth, height: el.offsetHeight });
    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry?.isIntersecting) {
          setVisible(true);
          io.disconnect();
        }
      },
      { threshold: 0.5 },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  const { width, height } = size;
  const pad = 8;
  const ease = 'cubic-bezier(0.65, 0, 0.35, 1)';

  const renderShape = () => {
    if (!width || !height) return null;
    const svgStyle: React.CSSProperties = {
      position: 'absolute',
      top: -pad,
      left: -pad,
      width: width + pad * 2,
      height: height + pad * 2,
      overflow: 'visible',
      pointerEvents: 'none',
      filter: glow ? `drop-shadow(0 0 6px ${color})` : undefined,
    };

    if (variant === 'marker') {
      return (
        <svg style={svgStyle} aria-hidden="true">
          <rect
            x={pad - 2}
            y={pad - 2}
            width={width + 4}
            height={height + 4}
            rx={2}
            fill={color}
            style={{
              opacity: visible ? 0.3 : 0,
              transition: `opacity ${duration}s ${ease} ${delay}s`,
            }}
          />
        </svg>
      );
    }

    const y = height + pad + 2;
    const len = width + 10;
    const d = `M ${pad - 2} ${y} Q ${pad + width * 0.25} ${y - 3} ${pad + width * 0.5} ${y} T ${pad + width + 2} ${y}`;
    return (
      <svg style={svgStyle} aria-hidden="true">
        <path
          d={d}
          fill="none"
          stroke={color}
          strokeWidth={strokeWidth}
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeDasharray={len}
          strokeDashoffset={visible ? 0 : len}
          style={{ transition: `stroke-dashoffset ${duration}s ${ease} ${delay}s` }}
        />
      </svg>
    );
  };

  return (
    <span ref={ref} className={cn('relative inline-block', className)}>
      {renderShape()}
      <span className="relative z-10">{children}</span>
    </span>
  );
};

export type ShinyTextProps = {
  readonly children: ReactNode;
  readonly color?: string;
  readonly shineColor?: string;
  readonly speed?: number;
  readonly delay?: number;
  readonly className?: string;
};

export const ShinyText = ({
  children,
  color = '#8a8a8a',
  shineColor = '#ffffff',
  speed = 2.5,
  delay = 1,
  className,
}: ShinyTextProps) => {
  const reduceMotion = useReducedMotion();
  return (
    <m.span
      className={cn('inline-block bg-clip-text text-transparent', className)}
      style={{
        backgroundImage: `linear-gradient(120deg, ${color} 40%, ${shineColor} 50%, ${color} 60%)`,
        backgroundSize: '250% 100%',
        WebkitBackgroundClip: 'text',
      }}
      initial={{ backgroundPosition: '150% 0' }}
      animate={reduceMotion ? undefined : { backgroundPosition: ['150% 0', '-50% 0'] }}
      transition={{
        duration: speed,
        ease: 'easeInOut',
        repeat: Number.POSITIVE_INFINITY,
        repeatDelay: delay,
      }}
    >
      {children}
    </m.span>
  );
};
