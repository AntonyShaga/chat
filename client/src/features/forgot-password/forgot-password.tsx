'use client';

import { useState } from 'react';

import { LockIcon } from '@/components/icons';

import { ForgotPasswordForm } from './components/forgot-password-form';
import { ForgotPasswordSuccess } from './components/forgot-password-success';

export function ForgotPassword() {
  const [submittedEmail, setSubmittedEmail] = useState<string | null>(null);

  return (
    <section className="w-full max-w-md bg-card px-4 py-5 text-card-foreground sm:rounded-2xl sm:border sm:px-6 sm:py-6 sm:shadow-lg md:px-8 md:py-8">
      {submittedEmail ? (
        <ForgotPasswordSuccess email={submittedEmail} />
      ) : (
        <>
          <div className="text-center">
            <div className="mx-auto mb-4 flex size-14 items-center justify-center rounded-2xl bg-primary/10 text-primary">
              <LockIcon className="size-7" />
            </div>

            <h1 className="text-xl font-semibold sm:text-2xl">
              Forgot your password?
            </h1>

            <p className="mt-1.5 text-sm text-muted-foreground sm:mt-2 sm:text-base">
              Enter your email address and we&apos;ll send you password reset
              instructions.
            </p>
          </div>

          <ForgotPasswordForm onSuccess={setSubmittedEmail} />
        </>
      )}
    </section>
  );
}
