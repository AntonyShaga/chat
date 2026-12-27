'use client';

import { useState } from 'react';

import { MailIcon } from '@/components/icons';

import { ResendVerificationForm } from './components/resend-verification-form';
import { ResendVerificationSuccess } from './components/resend-verification-success';

export function ResendVerification() {
  const [submittedEmail, setSubmittedEmail] = useState<string | null>(null);

  return (
    <div className="w-full max-w-md bg-card px-4 py-5 text-card-foreground sm:rounded-2xl sm:border sm:px-6 sm:py-6 sm:shadow-lg md:px-8 md:py-8">
      <header className="mb-6 flex flex-col items-center text-center">
        <div className="mb-4 flex size-12 items-center justify-center rounded-2xl bg-primary/10 text-primary">
          <MailIcon className="size-5" />
        </div>

        <h1 className="text-xl font-semibold sm:text-2xl">
          {submittedEmail ? 'Check your email' : 'Resend verification email'}
        </h1>

        <p className="mt-2 text-sm leading-6 text-muted-foreground">
          {submittedEmail
            ? 'If your account requires verification, a new verification link will be sent to your email address.'
            : 'Enter the email address you used to create your account.'}
        </p>
      </header>

      {submittedEmail ? (
        <ResendVerificationSuccess
          email={submittedEmail}
          onReset={() => setSubmittedEmail(null)}
        />
      ) : (
        <ResendVerificationForm onSuccess={setSubmittedEmail} />
      )}
    </div>
  );
}
