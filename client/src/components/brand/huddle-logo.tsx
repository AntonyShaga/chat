import Link from 'next/link';

import { cn } from '@/lib/utils';
import { HuddleMark } from './huddle-mark';

type HuddleLogoProps = {
  href?: string;
  compact?: boolean;
  size?: 'sm' | 'md';
  className?: string;
  tileClassName?: string;
  markClassName?: string;
  wordmarkClassName?: string;
};

const tileSizes = {
  sm: {
    tile: 'size-8 rounded-[10px]',
    mark: 'size-[18px]',
  },
  md: {
    tile: 'size-9 rounded-[11px]',
    mark: 'size-[22px]',
  },
};

export function HuddleLogo({
  href,
  compact = false,
  size = 'md',
  className,
  tileClassName,
  markClassName,
  wordmarkClassName,
}: HuddleLogoProps) {
  const sizes = tileSizes[size];

  const content = (
    <>
      <span
        className={cn(
          'flex shrink-0 items-center justify-center bg-primary text-primary-foreground shadow-sm',
          sizes.tile,
          tileClassName,
        )}
      >
        <HuddleMark className={cn(sizes.mark, markClassName)} />
      </span>

      {!compact && (
        <span
          className={cn(
            'text-lg font-semibold tracking-tight text-foreground',
            wordmarkClassName,
          )}
        >
          huddle
        </span>
      )}
    </>
  );

  if (href) {
    return (
      <Link
        href={href}
        aria-label="huddle home"
        className={cn(
          'inline-flex items-center gap-2.5 rounded-xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background',
          className,
        )}
      >
        {content}
      </Link>
    );
  }

  return (
    <span className={cn('inline-flex items-center gap-2.5', className)}>
      {content}
    </span>
  );
}
