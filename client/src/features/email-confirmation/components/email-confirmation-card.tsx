import Link from 'next/link';

import {
  BoltIcon,
  CheckIcon,
  ShieldCheckIcon,
  TriangleAlertIcon,
} from '@/components/icons';

import { Loading } from '@/components/ui';

import {
  EMAIL_CONFIRMATION_CONFIG,
  type EmailConfirmationAction,
  type ConfirmationState,
} from '../email-confirmation.config';

type EmailConfirmationCardProps = {
  action: EmailConfirmationAction;
  state: ConfirmationState;
};

export function EmailConfirmationCard({
  action,
  state,
}: EmailConfirmationCardProps) {
  const config = EMAIL_CONFIRMATION_CONFIG[action];

  const content = {
    verifying: {
      title: config.verifyingTitle,
      description: 'This should only take a moment.',
      icon: <Loading className="size-7" />,
    },
    success: {
      title: config.successTitle,
      description: config.successDescription,
      icon: <CheckIcon className="size-7" />,
    },
    invalid: {
      title: config.invalidTitle,
      description: null,
      icon: <TriangleAlertIcon className="size-7" />,
    },
    error: {
      title: 'We couldn’t connect. Please try again',
      description: null,
      icon: <ShieldCheckIcon className="size-7" />,
    },
  }[state];

  const showSignInButton =
    state === 'success' && action === 'confirm-email-change';

  return (
    <main className="flex min-h-screen items-center justify-center bg-background px-5 py-8">
      <section
        aria-live="polite"
        aria-busy={state === 'verifying'}
        className="w-full max-w-[390px] rounded-3xl border border-border bg-card px-6 py-8 text-center shadow-[0_18px_50px_-28px_rgba(23,50,59,.35)] sm:px-9"
      >
        <div className="mb-7 flex justify-center">
          <div className="flex items-center gap-2.5 text-foreground">
            <div
              aria-label="Chat home"
              className="flex size-10 items-center justify-center rounded-xl bg-primary text-primary-foreground shadow-sm sm:size-12"
            >
              <BoltIcon className="size-4 sm:size-5" />
            </div>

            <span className="font-semibold tracking-tight">huddle</span>
          </div>
        </div>

        <div className="mx-auto mb-5 flex size-12 items-center justify-center rounded-2xl bg-primary/10 text-primary">
          {content.icon}
        </div>

        <h1 className="font-serif text-2xl font-semibold tracking-tight text-balance">
          {content.title}
        </h1>

        {content.description && (
          <p className="mt-2 text-sm leading-6 text-muted-foreground">
            {content.description}
          </p>
        )}

        {showSignInButton && (
          <Link
            href="/sign-in"
            className="mt-6 inline-flex h-11 w-full items-center justify-center rounded-lg bg-primary px-5 text-sm font-medium text-primary-foreground transition hover:opacity-90"
          >
            Sign in
          </Link>
        )}
      </section>
    </main>
  );
}
