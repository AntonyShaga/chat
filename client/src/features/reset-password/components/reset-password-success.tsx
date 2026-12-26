import Link from 'next/link';

import { CheckIcon } from '@/components/icons';

export function ResetPasswordSuccess() {
  return (
    <div className="text-center" aria-live="polite">
      <div className="mx-auto flex size-14 items-center justify-center rounded-2xl bg-primary/10 text-primary">
        <CheckIcon className="size-7" />
      </div>

      <h1 className="mt-4 text-xl font-semibold sm:text-2xl">
        Password reset successful
      </h1>

      <p className="mt-2 text-sm text-muted-foreground sm:text-base">
        Your password has been updated successfully. Sign in with your new
        password to access your workspace.
      </p>

      <Link
        className="mt-6 flex h-11 w-full items-center justify-center rounded-xl bg-primary px-4 text-sm font-medium text-primary-foreground transition hover:opacity-90"
        href="/sign-in"
      >
        Sign in
      </Link>
    </div>
  );
}
