import Link from 'next/link';

import { ArrowLeftIcon } from '@/components/icons';

export function ChangePasswordHeader() {
  return (
    <header className="relative flex min-h-14 shrink-0 items-center justify-center border-b px-14 lg:min-h-16 lg:justify-start lg:gap-3 lg:px-8">
      <Link
        aria-label="Back to security settings"
        className="absolute left-14 flex size-9 items-center justify-center rounded-lg text-muted-foreground transition hover:bg-muted hover:text-foreground lg:static"
        href="/profile/security"
      >
        <ArrowLeftIcon className="size-5" />
      </Link>

      <h1 className="truncate text-base font-semibold sm:text-lg">
        Change password
      </h1>
    </header>
  );
}
