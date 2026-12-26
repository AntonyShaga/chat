'use client';

import { useContext, useState, type FormEvent } from 'react';

import { ChatProfileContext } from '@/app/chat-profile-provider';
import { Button, Input } from '@/components/ui';

type ChangeEmailFormProps = {
  onSuccess: (email: string) => void;
};

export function ChangeEmailForm({ onSuccess }: ChangeEmailFormProps) {
  const { profile } = useContext(ChatProfileContext);

  const [newEmail, setNewEmail] = useState('');
  const [currentPassword, setCurrentPassword] = useState('');

  const [isPending, setIsPending] = useState(false);
  const [error, setError] = useState('');

  if (!profile) {
    return null;
  }

  const currentEmail = profile.email;

  const normalizedEmail = newEmail.trim().toLowerCase();

  const isEmailValid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(normalizedEmail);

  const isSameEmail =
    normalizedEmail.length > 0 &&
    normalizedEmail === currentEmail?.toLowerCase();

  const canSubmit =
    isEmailValid && !isSameEmail && currentPassword.length > 0 && !isPending;

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    if (!canSubmit) {
      return;
    }

    setIsPending(true);
    setError('');

    try {
      const response = await fetch('/api/auth/change-email', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          newEmail: normalizedEmail,
          currentPassword,
        }),
      });

      if (!response.ok) {
        const data = await response.json().catch(() => null);

        const message = data?.message;

        throw new Error(
          Array.isArray(message)
            ? message.join(', ')
            : message || 'Failed to request email change',
        );
      }

      setCurrentPassword('');
      onSuccess(normalizedEmail);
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
      <div className="rounded-xl bg-muted/60 p-3 sm:p-4">
        <p className="text-xs text-muted-foreground">Current email</p>

        <p className="mt-1 break-all text-sm font-medium sm:text-base">
          {currentEmail ?? 'Not added'}
        </p>
      </div>

      <Input
        name="newEmail"
        label="New email address"
        type="email"
        autoComplete="email"
        placeholder="you@company.com"
        value={newEmail}
        onChange={(event) => {
          setNewEmail(event.target.value);
          setError('');
        }}
        error={
          isSameEmail
            ? 'New email must differ from your current email'
            : undefined
        }
        disabled={isPending}
        required
      />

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

      {error && (
        <p className="text-sm text-destructive" role="alert">
          {error}
        </p>
      )}

      <Button type="submit" size="lg" className="w-full" disabled={!canSubmit}>
        {isPending
          ? 'Please wait...'
          : currentEmail
            ? 'Change email'
            : 'Add email'}
      </Button>

      <p className="text-center text-xs leading-relaxed text-muted-foreground sm:text-sm">
        We'll send a confirmation link to your new email address. Your email
        will change once you confirm it.
      </p>
    </form>
  );
}
