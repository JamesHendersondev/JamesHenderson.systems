'use client';

import { useReducedMotion } from 'motion/react';
import * as React from 'react';
import { cn } from './cn';

export interface ScrambleTextProps {
  readonly text: string;
  readonly scrambleChars?: string;
  readonly duration?: number;
  readonly speed?: number;
  readonly className?: string;
  readonly as?: 'span' | 'p' | 'div' | 'h1' | 'h2' | 'h3';
  readonly preserveWhitespace?: boolean;
}

const getRandomGlyph = (chars: string): string => {
  const index = Math.floor(Math.random() * chars.length);
  return chars[index] ?? '.';
};

export const ScrambleText = ({
  text,
  scrambleChars = '.:',
  duration = 0.9,
  speed = 0.04,
  className,
  as: Component = 'span',
  preserveWhitespace = true,
}: ScrambleTextProps) => {
  const [displayText, setDisplayText] = React.useState<string>(text);
  const reduceMotion = Boolean(useReducedMotion());
  const rafRef = React.useRef<number | null>(null);

  React.useEffect(() => {
    if (reduceMotion || !text) {
      setDisplayText(text);
      return;
    }

    const durationMs = duration * 1000;
    const speedMs = speed * 1000;
    const startTime = performance.now();
    const targetLength = text.length;

    const revealDelays = Array.from({ length: targetLength }, (_, i) => {
      const positionRatio = targetLength > 1 ? i / (targetLength - 1) : 0;
      return 0.15 + durationMs * (0.6 * positionRatio + 0.4 * Math.random());
    });

    let lastFlickerTime = 0;
    const currentChars = Array.from({ length: targetLength }, (_, i) => {
      const char = text[i];
      if (preserveWhitespace && char === ' ') return ' ';
      return getRandomGlyph(scrambleChars);
    });

    const tick = (now: number) => {
      const elapsed = now - startTime;
      let allSettled = true;

      const shouldFlicker = now - lastFlickerTime >= speedMs;
      if (shouldFlicker) {
        lastFlickerTime = now;
      }

      for (let i = 0; i < targetLength; i++) {
        const targetChar = text[i] ?? '';

        if (preserveWhitespace && targetChar === ' ') {
          currentChars[i] = ' ';
          continue;
        }

        const revealAt = revealDelays[i] ?? durationMs;

        if (elapsed >= revealAt) {
          currentChars[i] = targetChar;
        } else {
          allSettled = false;
          if (shouldFlicker) {
            currentChars[i] = getRandomGlyph(scrambleChars);
          }
        }
      }

      setDisplayText(currentChars.join(''));

      if (!allSettled && elapsed < durationMs + 200) {
        rafRef.current = requestAnimationFrame(tick);
      } else {
        setDisplayText(text);
      }
    };

    rafRef.current = requestAnimationFrame(tick);

    return () => {
      if (rafRef.current !== null) {
        cancelAnimationFrame(rafRef.current);
      }
    };
  }, [text, scrambleChars, duration, speed, reduceMotion, preserveWhitespace]);

  return (
    <Component aria-label={text} className={cn('inline-block whitespace-pre-wrap', className)}>
      <span aria-hidden="true">{displayText}</span>
    </Component>
  );
};
