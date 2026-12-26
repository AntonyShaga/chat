'use client';

import { useState } from 'react';

import { MailIcon } from '@/components/icons';

import { ChangeEmailHeader } from './components/change-email-header';
import { ChangeEmailForm } from './components/change-email-form';
import { ChangeEmailSuccess } from './components/change-email-success';

export function ChangeEmail() {
  const [submittedEmail, setSubmittedEmail] = useState<string | null>(null);

  return (
    <>
      <ChangeEmailHeader />

      <section className="min-h-0 flex-1 overflow-y-auto px-3 py-4 sm:px-6 sm:py-6 lg:px-8 lg:py-8">
        <div className="mx-auto w-full max-w-xl">
          <div className="rounded-2xl border bg-card p-4 text-card-foreground shadow-sm sm:p-6 lg:p-8">
            {submittedEmail ? (
              <ChangeEmailSuccess email={submittedEmail} />
            ) : (
              <>
                <div className="mx-auto flex size-11 items-center justify-center rounded-xl bg-primary/10 text-primary sm:size-14 sm:rounded-2xl">
                  <MailIcon className="size-5 sm:size-7" />
                </div>

                <div className="mt-4 text-center sm:mt-6">
                  <h2 className="text-xl font-semibold sm:text-2xl">
                    Change email address
                  </h2>

                  <p className="mt-1.5 text-sm text-muted-foreground sm:mt-2 sm:text-base">
                    Update the email address used to sign in and receive
                    notifications.
                  </p>
                </div>

                <ChangeEmailForm onSuccess={setSubmittedEmail} />
              </>
            )}
          </div>
        </div>
      </section>
    </>
  );
}
