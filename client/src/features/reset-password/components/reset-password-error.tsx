import Link from 'next/link';

import { ArrowLeftIcon, TriangleAlertIcon } from '@/components/icons';

export function ResetPasswordError() {
  return (
    <div className="text-center" role="alert">
      <div className="mx-auto flex size-14 items-center justify-center rounded-2xl bg-destructive/10 text-destructive">
        <TriangleAlertIcon className="size-7" />
      </div>

      <h1 className="mt-4 text-xl font-semibold sm:text-2xl">
        This reset link is no longer valid
      </h1>

      <p className="mt-2 text-sm text-muted-foreground sm:text-base">
        Your password reset link may be invalid, expired, or already used.
      </p>

      <p className="mt-3 text-sm text-muted-foreground">
        Request a new link to reset your password.
      </p>

      <Link
        className="mt-6 flex h-11 w-full items-center justify-center rounded-xl bg-primary px-4 text-sm font-medium text-primary-foreground transition hover:opacity-90"
        href="/forgot-password"
      >
        Request a new link
      </Link>

      <Link
        className="mt-3 flex min-h-10 items-center justify-center gap-2 text-sm font-medium text-muted-foreground transition hover:text-foreground"
        href="/sign-in"
      >
        <ArrowLeftIcon className="size-4 shrink-0" />

        <span>Back to sign in</span>
      </Link>
    </div>
  );
}
