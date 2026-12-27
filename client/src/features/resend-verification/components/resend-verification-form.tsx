'use client';

import { useState, type FormEvent } from 'react';
import Link from 'next/link';

import { Button, Input } from '@/components/ui';

type ResendVerificationFormProps = {
  onSuccess: (email: string) => void;
};

const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export function ResendVerificationForm({
  onSuccess,
}: ResendVerificationFormProps) {
  const [email, setEmail] = useState('');
  const [emailError, setEmailError] = useState('');
  const [requestError, setRequestError] = useState('');
  const [isPending, setIsPending] = useState(false);

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    if (isPending) return;

    setEmailError('');
    setRequestError('');

    const normalizedEmail = email.trim().toLowerCase();

    if (!normalizedEmail) {
      setEmailError('Enter your email address.');
      return;
    }

    if (!emailPattern.test(normalizedEmail)) {
      setEmailError('Enter a valid email address.');
      return;
    }

    setIsPending(true);

    try {
      const response = await fetch('/api/auth/resend-verification', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          email: normalizedEmail,
        }),
      });

      if (!response.ok) {
        const data = await response.json().catch(() => null);

        throw new Error(
          Array.isArray(data?.message)
            ? data.message.join(', ')
            : (data?.message ?? 'Failed to resend verification email.'),
        );
      }

      onSuccess(normalizedEmail);
    } catch (error) {
      setRequestError(
        error instanceof Error
          ? error.message
          : 'Something went wrong. Please try again.',
      );
    } finally {
      setIsPending(false);
    }
  };

  return (
    <form noValidate onSubmit={handleSubmit} className="grid gap-4">
      {requestError && (
        <p
          role="alert"
          className="rounded-xl border border-destructive/20 bg-destructive/10 p-3 text-sm text-destructive"
        >
          {requestError}
        </p>
      )}

      <Input
        label="Email address"
        type="email"
        autoComplete="email"
        placeholder="you@company.com"
        value={email}
        error={emailError}
        disabled={isPending}
        onChange={(event) => {
          setEmail(event.target.value);
          setEmailError('');
          setRequestError('');
        }}
      />

      <Button type="submit" size="lg" className="w-full" disabled={isPending}>
        {isPending ? 'Sending email...' : 'Resend verification email'}
      </Button>

      <Link
        href="/sign-in"
        className="text-center text-sm text-muted-foreground transition hover:text-foreground"
      >
        ← Back to sign in
      </Link>
    </form>
  );
}
