import Link from 'next/link';

import { MailIcon } from '@/components/icons';

type ForgotPasswordSuccessProps = {
  email: string;
};

export function ForgotPasswordSuccess({ email }: ForgotPasswordSuccessProps) {
  return (
    <div className="text-center" aria-live="polite">
      <div className="mx-auto flex size-14 items-center justify-center rounded-2xl bg-primary/10 text-primary">
        <MailIcon className="size-7" />
      </div>

      <h1 className="mt-4 text-xl font-semibold sm:text-2xl">
        Check your email
      </h1>

      <p className="mt-2 text-sm text-muted-foreground sm:text-base">
        If your account supports password reset, we&apos;ll send reset
        instructions to:
      </p>

      <div className="mt-4 break-all rounded-xl bg-muted/60 px-4 py-3 text-sm font-medium">
        {email}
      </div>

      <p className="mt-4 text-sm text-muted-foreground">
        Follow the link in the email to reset your password. If you don&apos;t
        receive an email, check your spam folder.
      </p>

      <Link
        className="mt-6 flex h-11 w-full items-center justify-center rounded-xl bg-primary px-4 text-sm font-medium text-primary-foreground transition hover:opacity-90"
        href="/sign-in"
      >
        Back to sign in
      </Link>
    </div>
  );
}
