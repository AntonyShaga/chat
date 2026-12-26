'use client';

import Link from 'next/link';
import { type FormEvent, useState } from 'react';

import { ArrowLeftIcon } from '@/components/icons';
import { Button, Input, PasswordRequirements } from '@/components/ui';
import { isPasswordValid } from '@/lib/password-validation';

type ResetPasswordFormProps = {
  token: string;
  onSuccess: () => void;
  onInvalidToken: () => void;
};

export function ResetPasswordForm({
  token,
  onSuccess,
  onInvalidToken,
}: ResetPasswordFormProps) {
  const [password, setPassword] = useState('');
  const [passwordConfirmation, setPasswordConfirmation] = useState('');

  const [isPending, setIsPending] = useState(false);
  const [error, setError] = useState('');

  const passwordsMatch =
    passwordConfirmation.length > 0 && password === passwordConfirmation;

  const passwordsMismatch =
    passwordConfirmation.length > 0 && password !== passwordConfirmation;

  const canSubmit = isPasswordValid(password) && passwordsMatch && !isPending;

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    if (!canSubmit) {
      return;
    }

    setIsPending(true);
    setError('');

    try {
      const response = await fetch('/api/auth/reset-password', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          token,
          password,
          passwordConfirmation,
        }),
      });

      if (response.status === 401) {
        onInvalidToken();

        return;
      }

      if (!response.ok) {
        const data = await response.json().catch(() => null);

        throw new Error(
          Array.isArray(data?.message)
            ? data.message.join(', ')
            : (data?.message ?? 'Unable to reset your password'),
        );
      }

      setPassword('');
      setPasswordConfirmation('');

      onSuccess();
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
      <div className="space-y-2">
        <Input
          label="New password"
          type="password"
          autoComplete="new-password"
          value={password}
          disabled={isPending}
          onChange={(event) => {
            setPassword(event.target.value);
            setError('');
          }}
          required
        />

        <PasswordRequirements password={password} />
      </div>

      <Input
        label="Confirm new password"
        type="password"
        autoComplete="new-password"
        value={passwordConfirmation}
        disabled={isPending}
        error={passwordsMismatch ? 'Passwords do not match' : undefined}
        onChange={(event) => {
          setPasswordConfirmation(event.target.value);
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
        {isPending ? 'Resetting password...' : 'Reset password'}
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
