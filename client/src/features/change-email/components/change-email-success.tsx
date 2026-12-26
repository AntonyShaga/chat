import Link from 'next/link';

import { MailIcon } from '@/components/icons';

type ChangeEmailSuccessProps = {
  email: string;
};

export function ChangeEmailSuccess({ email }: ChangeEmailSuccessProps) {
  return (
    <>
      <div className="mx-auto flex size-11 items-center justify-center rounded-xl bg-primary/10 text-primary sm:size-14 sm:rounded-2xl">
        <MailIcon className="size-5 sm:size-7" />
      </div>

      <div className="mt-4 text-center sm:mt-6">
        <h2 className="text-xl font-semibold sm:text-2xl">Check your email</h2>

        <p className="mt-1.5 text-sm text-muted-foreground sm:mt-2 sm:text-base">
          We've sent a confirmation link to your new email address.
        </p>
      </div>

      <div className="mt-5 space-y-4 sm:mt-7 sm:space-y-5">
        <div className="rounded-xl bg-muted/60 p-3 text-center sm:p-4">
          <p className="text-xs text-muted-foreground">
            Confirmation email sent to
          </p>

          <p className="mt-1 break-all text-sm font-medium sm:text-base">
            {email}
          </p>
        </div>

        <p className="text-center text-sm leading-relaxed text-muted-foreground">
          Your current email address will remain unchanged until you confirm
          your new email address.
        </p>

        <Link
          href="/profile/security"
          className="inline-flex h-11 w-full items-center justify-center rounded-lg bg-primary px-5 text-sm font-medium text-primary-foreground transition hover:opacity-90"
        >
          Back to security settings
        </Link>
      </div>
    </>
  );
}
