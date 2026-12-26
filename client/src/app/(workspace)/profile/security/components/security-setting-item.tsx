import Link from 'next/link';

import { Button } from '@/components/ui';
import { cn } from '@/lib/utils';

export type SecuritySettingItemProps = {
  title: string;
  description: string;
  actionLabel: string;
  href: string;
  disabled?: boolean;
  isEmpty?: boolean;
};

export function SecuritySettingItem({
  title,
  description,
  actionLabel,
  href,
  disabled = false,
  isEmpty = false,
}: SecuritySettingItemProps) {
  return (
    <section className="flex flex-col gap-4 rounded-2xl border bg-card p-4 text-card-foreground sm:flex-row sm:items-center sm:gap-6 sm:px-6 sm:py-5">
      <div className="min-w-0 flex-1">
        <h3 className="text-sm font-medium sm:text-base">{title}</h3>

        <p
          className={cn(
            'mt-1 min-w-0 truncate text-sm text-muted-foreground sm:text-base',
            isEmpty && 'italic',
          )}
        >
          {description}
        </p>
      </div>

      {disabled ? (
        <Button
          variant="outline"
          className="w-full shrink-0 sm:w-auto"
          disabled
        >
          {actionLabel}
        </Button>
      ) : (
        <Link
          className="inline-flex h-10 w-full shrink-0 items-center justify-center rounded-lg border border-border px-4 text-sm font-medium transition hover:bg-muted sm:w-auto"
          href={href}
        >
          {actionLabel}
        </Link>
      )}
    </section>
  );
}
