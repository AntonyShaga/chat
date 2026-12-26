import type { ComponentPropsWithRef } from 'react';
import { cn } from '@/lib/utils';

export type SearchInputProps = Omit<ComponentPropsWithRef<'input'>, 'type'>;

export function SearchInput({
  className,
  placeholder = 'Search',
  ...props
}: SearchInputProps) {
  return (
    <div className="relative">
      <svg
        xmlns="http://www.w3.org/2000/svg"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth={2}
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
        className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground"
      >
        <circle cx="11" cy="11" r="8" />
        <path d="m21 21-4.35-4.35" />
      </svg>

      <input
        {...props}
        type="search"
        placeholder={placeholder}
        aria-label={props['aria-label'] ?? placeholder}
        className={cn(
          'h-9 w-full rounded-lg border border-border',
          'bg-background pl-9 pr-3 text-sm',
          'outline-none focus:border-primary',
          'disabled:cursor-not-allowed disabled:opacity-60',
          className,
        )}
      />
    </div>
  );
}
