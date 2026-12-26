'use client';

import { useEffect, useRef, useState } from 'react';
import { useRouter } from 'next/navigation';

import { EmailConfirmationCard } from './components/email-confirmation-card';

import type {
  ConfirmationState,
  EmailConfirmationAction,
} from './email-confirmation.config';

type EmailConfirmationProps = {
  token: string;
  action: EmailConfirmationAction;
};

export function EmailConfirmation({ token, action }: EmailConfirmationProps) {
  const router = useRouter();

  const started = useRef(false);

  const [state, setState] = useState<ConfirmationState>(
    token.trim() ? 'verifying' : 'invalid',
  );

  useEffect(() => {
    if (started.current) {
      return;
    }

    started.current = true;

    const url = new URL(window.location.href);

    url.searchParams.delete('token');

    window.history.replaceState(
      window.history.state,
      '',
      `${url.pathname}${url.search}${url.hash}`,
    );

    if (!token.trim()) {
      return;
    }

    async function confirmEmail() {
      try {
        const response = await fetch(`/api/auth/${action}`, {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
          },
          body: JSON.stringify({ token }),
          referrerPolicy: 'no-referrer',
        });

        if (!response.ok) {
          setState(response.status === 400 ? 'invalid' : 'error');

          return;
        }

        if (action === 'verify-email') {
          const result = await response.json();

          if (result.requiresSignIn === true) {
            router.replace('/sign-in');
            return;
          }

          if (result.requiresSignIn !== false) {
            setState('error');
            return;
          }

          setState('success');
          router.replace('/');

          return;
        }

        setState('success');
      } catch {
        setState('error');
      }
    }

    void confirmEmail();
  }, [action, router, token]);

  return <EmailConfirmationCard action={action} state={state} />;
}
