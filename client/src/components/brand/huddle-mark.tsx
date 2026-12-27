import type { SVGProps } from 'react';

export function HuddleMark({ ...props }: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 40 40" fill="none" aria-hidden="true" {...props}>
      <rect x="3" y="4" width="25" height="21" rx="9.5" fill="currentColor" />

      <path d="M10.5 21.5 7 32l10.5-8.3Z" fill="currentColor" />

      <circle
        cx="10"
        cy="14.5"
        r="2.1"
        fill="var(--mark-hole, var(--primary))"
      />

      <circle
        cx="15.5"
        cy="14.5"
        r="2.1"
        fill="var(--mark-hole, var(--primary))"
      />

      <circle
        cx="21"
        cy="14.5"
        r="2.1"
        fill="var(--mark-hole, var(--primary))"
      />

      <rect
        x="25"
        y="22.5"
        width="13"
        height="11.5"
        rx="5.75"
        fill="var(--mark-accent, var(--accent))"
      />

      <path
        d="M32.5 31.5 35.5 38.5 28 34Z"
        fill="var(--mark-accent, var(--accent))"
      />
    </svg>
  );
}
