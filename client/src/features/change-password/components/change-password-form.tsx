'use client';

import { useRouter } from 'next/navigation';
import { type FormEvent, useState } from 'react';

import { Button, Input, PasswordRequirements } from '@/components/ui';

import { isPasswordValid } from '@/lib/password-validation';

export function ChangePasswordForm() {
  const router = useRouter();

  const [currentPassword, setCurrentPassword] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [passwordConfirmation, setPasswordConfirmation] = useState('');

  const [isPending, setIsPending] = useState(false);
  const [error, setError] = useState('');

  const meetsRequirements = isPasswordValid(newPassword);

  const passwordsMatch =
    passwordConfirmation.length > 0 && newPassword === passwordConfirmation;

  const isPasswordMismatch = passwordConfirmation.length > 0 && !passwordsMatch;

  const isSamePassword =
    newPassword.length > 0 && currentPassword === newPassword;

  const canSubmit =
    currentPassword.length > 0 &&
    meetsRequirements &&
    passwordsMatch &&
    !isSamePassword &&
    !isPending;

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    if (!canSubmit) {
      return;
    }

    setIsPending(true);
    setError('');

    try {
      const response = await fetch('/api/auth/change-password', {
        method: 'PATCH',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          currentPassword,
          newPassword,
          passwordConfirmation,
        }),
      });

      if (!response.ok) {
        const data = await response.json().catch(() => null);

        const message = data?.message;

        throw new Error(
          Array.isArray(message)
            ? message.join(', ')
            : message || 'Failed to change password',
        );
      }

      router.replace('/sign-in');
    } catch (error) {
      setError(error instanceof Error ? error.message : 'Something went wrong');
    } finally {
      setIsPending(false);
    }
  }

  return (
    <form
      className="mt-5 space-y-4 sm:mt-7 sm:space-y-5"
      onSubmit={handleSubmit}
    >
      <Input
        name="currentPassword"
        label="Current password"
        type="password"
        autoComplete="current-password"
        placeholder="Enter your current password"
        value={currentPassword}
        onChange={(event) => {
          setCurrentPassword(event.target.value);
          setError('');
        }}
        disabled={isPending}
        required
      />

      <Input
        name="newPassword"
        label="New password"
        type="password"
        autoComplete="new-password"
        placeholder="Choose a password"
        value={newPassword}
        onChange={(event) => {
          setNewPassword(event.target.value);
          setError('');
        }}
        error={
          isSamePassword
            ? 'New password must differ from the current password'
            : undefined
        }
        disabled={isPending}
        required
      />

      <PasswordRequirements password={newPassword} />

      <Input
        name="passwordConfirmation"
        label="Confirm new password"
        type="password"
        autoComplete="new-password"
        placeholder="Repeat your password"
        value={passwordConfirmation}
        onChange={(event) => {
          setPasswordConfirmation(event.target.value);
          setError('');
        }}
        error={isPasswordMismatch ? 'Passwords do not match' : undefined}
        disabled={isPending}
        required
      />

      {error && (
        <p className="text-sm text-destructive" role="alert">
          {error}
        </p>
      )}

      <Button type="submit" size="lg" className="w-full" disabled={!canSubmit}>
        {isPending ? 'Updating password...' : 'Update password'}
      </Button>
    </form>
  );
}
