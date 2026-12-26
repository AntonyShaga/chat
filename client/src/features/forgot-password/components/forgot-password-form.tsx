'use client';

import Link from 'next/link';
import { type FormEvent, useState } from 'react';

import { ArrowLeftIcon } from '@/components/icons';
import { Button, Input } from '@/components/ui';

type ForgotPasswordFormProps = {
  onSuccess: (email: string) => void;
};

export function ForgotPasswordForm({ onSuccess }: ForgotPasswordFormProps) {
  const [email, setEmail] = useState('');
  const [isPending, setIsPending] = useState(false);
  const [error, setError] = useState('');

  const normalizedEmail = email.trim().toLowerCase();

  const isEmailValid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(normalizedEmail);

  const canSubmit = isEmailValid && !isPending;

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    if (!canSubmit) {
      return;
    }

    setIsPending(true);
    setError('');

    try {
      const response = await fetch('/api/auth/forgot-password', {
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
            : (data?.message ?? 'Unable to send reset instructions'),
        );
      }

      onSuccess(normalizedEmail);
    } catch (error) {
      setError(error instanceof Error ? error.message : 'Something went wrong');
    } finally {
      setIsPending(false);
    }
  }

  return (
    <form
      className="mt-5 space-y-4 sm:mt-6 sm:space-y-5"
      onSubmit={handleSubmit}
    >
      <Input
        label="Email address"
        type="email"
        autoComplete="email"
        placeholder="you@company.com"
        value={email}
        disabled={isPending}
        onChange={(event) => {
          setEmail(event.target.value);
          setError('');
        }}
        required
      />

      {error && (
        <p role="alert" className="text-sm text-destructive">
          {error}
        </p>
      )}

      <Button className="w-full" size="lg" type="submit" disabled={!canSubmit}>
        {isPending ? 'Please wait...' : 'Send reset instructions'}
      </Button>

      <Link
        className="flex min-h-10 items-center justify-center gap-2 text-sm font-medium text-muted-foreground transition hover:text-foreground"
        href="/sign-in"
      >
        <ArrowLeftIcon className="size-4 shrink-0" />

        <span>Back to sign in</span>
      </Link>
    </form>
  );
}
