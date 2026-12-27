import Link from 'next/link';
import type { ComponentProps } from 'react';

import { cn } from '@/lib/utils';

type TextLinkProps = ComponentProps<typeof Link>;

export function TextLink({ className, children, ...props }: TextLinkProps) {
  return (
    <Link
      {...props}
      className={cn(
        'font-medium text-primary transition hover:opacity-70',
        className,
      )}
    >
      {children}
    </Link>
  );
}
