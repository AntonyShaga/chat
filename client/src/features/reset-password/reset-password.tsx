'use client';

import { useState } from 'react';

import { LockIcon } from '@/components/icons';

import { ResetPasswordForm } from './components/reset-password-form';
import { ResetPasswordSuccess } from './components/reset-password-success';
import { ResetPasswordError } from './components/reset-password-error';

type ResetPasswordProps = {
  token: string | null;
};

type ResetPasswordStatus = 'form' | 'success' | 'error';

export function ResetPassword({ token }: ResetPasswordProps) {
  const [status, setStatus] = useState<ResetPasswordStatus>(
    token ? 'form' : 'error',
  );

  return (
    <section className="w-full max-w-md bg-card px-4 py-5 text-card-foreground sm:rounded-2xl sm:border sm:px-6 sm:py-6 sm:shadow-lg md:px-8 md:py-8">
      {status === 'success' ? (
        <ResetPasswordSuccess />
      ) : status === 'error' || !token ? (
        <ResetPasswordError />
      ) : (
        <>
          <div className="text-center">
            <div className="mx-auto mb-4 flex size-14 items-center justify-center rounded-2xl bg-primary/10 text-primary">
              <LockIcon className="size-7" />
            </div>

            <h1 className="text-xl font-semibold sm:text-2xl">
              Reset your password
            </h1>

            <p className="mt-1.5 text-sm text-muted-foreground sm:mt-2 sm:text-base">
              Enter a new password for your account. You&apos;ll use it the next
              time you sign in.
            </p>
          </div>

          <ResetPasswordForm
            token={token}
            onSuccess={() => setStatus('success')}
            onInvalidToken={() => setStatus('error')}
          />
        </>
      )}
    </section>
  );
}
