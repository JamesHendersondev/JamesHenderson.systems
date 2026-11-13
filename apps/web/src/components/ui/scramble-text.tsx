'use client';

import { useReducedMotion } from 'motion/react';
import * as React from 'react';
import { cn } from './cn';

export interface ScrambleTextProps {
  readonly text: string;
  readonly scrambleChars?: string;
  readonly duration?: number;
  readonly className?: string;
  readonly as?: 'span' | 'p' | 'div' | 'h1' | 'h2' | 'h3';
}

const getRandomChar = (chars: string): string => {
  const idx = Math.floor(Math.random() * chars.length);
  return chars[idx] ?? '.';
};

export const ScrambleText = ({
  text,
  scrambleChars = '.:',
  duration = 0.5,
  className,
  as: Component = 'span',
}: ScrambleTextProps) => {
  const [displayText, setDisplayText] = React.useState<string>(text);
  const reduceMotion = Boolean(useReducedMotion());
  const rafRef = React.useRef<number | null>(null);
  const prevTextRef = React.useRef<string>(text);

  React.useEffect(() => {
    if (prevTextRef.current === text) return;
    prevTextRef.current = text;

    if (reduceMotion) {
      setDisplayText(text);
      return;
    }

    const durationMs = duration * 1000;
    const startTime = performance.now();
    const targetLength = text.length;

    const animate = (currentTime: number) => {
      const elapsed = currentTime - startTime;
      const progress = Math.min(elapsed / durationMs, 1);

      let scrambled = '';
      for (let i = 0; i < targetLength; i++) {
        const char = text[i];
        if (char === ' ') {
          scrambled += ' ';
          continue;
        }

        const charProgressThreshold = (i + 1) / targetLength;

        if (progress >= charProgressThreshold) {
          scrambled += char;
        } else {
          scrambled += getRandomChar(scrambleChars);
        }
      }

      setDisplayText(scrambled);

      if (progress < 1) {
        rafRef.current = requestAnimationFrame(animate);
      }
    };

    rafRef.current = requestAnimationFrame(animate);

    return () => {
      if (rafRef.current !== null) {
        cancelAnimationFrame(rafRef.current);
      }
    };
  }, [text, scrambleChars, duration, reduceMotion]);

  return (
    <Component aria-label={text} className={cn('inline-block whitespace-pre-wrap', className)}>
      <span aria-hidden="true">{displayText}</span>
    </Component>
  );
};
