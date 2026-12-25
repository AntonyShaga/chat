'use client';

import { useEffect, useRef, useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import {
  BoltIcon,
  CheckIcon,
  ShieldCheckIcon,
  TriangleAlertIcon,
} from '@/components/icons';
import { Loading } from '@/components/ui';

type VerificationState = 'verifying' | 'success' | 'invalid' | 'error';

type VerificationResponse =
  | {
      requiresSignIn: true;
      message: string;
    }
  | {
      requiresSignIn: false;
      message: string;
      accessToken: string;
      refreshToken: string;
    };

export default function VerifyEmailContent({ token }: { token: string }) {
  const router = useRouter();
  const started = useRef(false);
  const [state, setState] = useState<VerificationState>(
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

    async function confirmEmail(verificationToken: string) {
      const authApiUrl = process.env.NEXT_PUBLIC_AUTH_API_URL;

      if (!authApiUrl) {
        setState('error');
        return;
      }

      try {
        const response = await fetch(
          `${authApiUrl}/authentication/verify-email`,
          {
            method: 'POST',
            headers: {
              'Content-Type': 'application/json',
            },
            body: JSON.stringify({ token: verificationToken }),
            referrerPolicy: 'no-referrer',
          },
        );

        if (!response.ok) {
          setState(response.status === 400 ? 'invalid' : 'error');
          return;
        }

        const result: VerificationResponse = await response.json();

        if (result.requiresSignIn) {
          router.replace('/sign-in');
          return;
        }

        if (!result.accessToken || !result.refreshToken) {
          setState('error');
          return;
        }

        sessionStorage.setItem(
          'auth-session',
          JSON.stringify({
            accessToken: result.accessToken,
            refreshToken: result.refreshToken,
          }),
        );

        setState('success');
      } catch {
        setState('error');
      }
    }

    void confirmEmail(token);
  }, [router, token]);

  useEffect(() => {
    if (state === 'success') {
      router.replace('/');
    }
  }, [router, state]);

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
              className="flex size-10 items-center justify-center rounded-xl bg-primary text-primary-foreground shadow-sm transition hover:opacity-90 sm:size-12"
            >
              <BoltIcon className="size-4 sm:size-5" />
            </div>
            <span className="font-semibold tracking-tight">huddle</span>
          </div>
        </div>

        <div className="mx-auto mb-5 flex size-12 items-center justify-center rounded-2xl bg-primary/10 text-primary">
          {state === 'verifying' && <Loading className="size-7" />}
          {state === 'success' && <CheckIcon className="size-7" />}
          {state === 'invalid' && <TriangleAlertIcon className="size-7" />}
          {state === 'error' && <ShieldCheckIcon className="size-7" />}
        </div>

        {state === 'verifying' && (
          <>
            <h1 className="font-serif text-2xl font-semibold tracking-tight text-balance">
              Verifying your email…
            </h1>
            <p className="mt-2 text-sm leading-6 text-muted-foreground">
              This should only take a moment.
            </p>
          </>
        )}

        {state === 'success' && (
          <>
            <h1 className="font-serif text-2xl font-semibold tracking-tight text-balance">
              Email verified
            </h1>
            <p className="mt-2 text-sm leading-6 text-muted-foreground">
              Opening your workspace…
            </p>
          </>
        )}

        {state === 'invalid' && (
          <h1 className="font-serif text-2xl font-semibold tracking-tight text-balance">
            This verification link is invalid or has expired
          </h1>
        )}

        {state === 'error' && (
          <h1 className="font-serif text-2xl font-semibold tracking-tight text-balance">
            We couldn’t connect. Please try again
          </h1>
        )}
      </section>
    </main>
  );
}
