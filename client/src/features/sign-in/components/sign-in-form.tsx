'use client';

import { type ChangeEvent, type FormEvent, useState } from 'react';
import { useRouter } from 'next/navigation';

import { signIn } from '@/lib/auth-api';
import { Button, Input, TextLink } from '@/components/ui';

const EMAIL_NOT_VERIFIED_MESSAGE =
  'Please verify your email address before signing in';

const TFA_REQUIRED_MESSAGE = 'Two-factor authentication code is required';

export function SignInForm() {
  const router = useRouter();

  const [identifier, setIdentifier] = useState('');
  const [password, setPassword] = useState('');
  const [rememberMe, setRememberMe] = useState(false);

  const [error, setError] = useState<string | null>(null);
  const [isPending, setIsPending] = useState(false);

  const [requiresTfa, setRequiresTfa] = useState(false);
  const [tfaCode, setTfaCode] = useState('');

  const requiresEmailVerification = error === EMAIL_NOT_VERIFIED_MESSAGE;

  const canSubmit =
    identifier.trim().length > 0 &&
    password.length >= 8 &&
    (!requiresTfa || tfaCode.length === 6) &&
    !isPending;

  function resetAuthenticationState() {
    setRequiresTfa(false);
    setTfaCode('');
    setError(null);
  }

  function handleIdentifierChange(event: ChangeEvent<HTMLInputElement>) {
    setIdentifier(event.target.value);
    resetAuthenticationState();
  }

  function handlePasswordChange(event: ChangeEvent<HTMLInputElement>) {
    setPassword(event.target.value);
    resetAuthenticationState();
  }

  function handleTfaCodeChange(event: ChangeEvent<HTMLInputElement>) {
    setTfaCode(event.target.value.replace(/\D/g, '').slice(0, 6));
    setError(null);
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    if (!canSubmit) {
      return;
    }

    const value = identifier.trim();

    setError(null);
    setIsPending(true);

    try {
      await signIn({
        ...(value.includes('@')
          ? { email: value.toLowerCase() }
          : { phone: value.replace(/[\s()-]/g, '') }),
        password,
        ...(requiresTfa ? { tfaCode } : {}),
      });

      router.replace('/chat');
    } catch (error) {
      const errorMessage =
        error instanceof Error ? error.message : 'Failed to sign in';

      if (errorMessage === TFA_REQUIRED_MESSAGE) {
        setRequiresTfa(true);
        setTfaCode('');
        return;
      }

      setError(errorMessage);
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
        label="Email or phone number"
        autoComplete="username"
        placeholder="you@company.com or +15065551234"
        value={identifier}
        onChange={handleIdentifierChange}
        disabled={isPending}
        required
      />

      <Input
        label="Password"
        type="password"
        autoComplete="current-password"
        placeholder="Enter your password"
        minLength={8}
        value={password}
        onChange={handlePasswordChange}
        disabled={isPending}
        required
      />

      {requiresTfa && (
        <div className="space-y-1.5">
          <Input
            label="Two-factor authentication code"
            type="text"
            autoComplete="one-time-code"
            inputMode="numeric"
            maxLength={6}
            pattern="[0-9]{6}"
            placeholder="000000"
            className="tracking-[0.3em]"
            value={tfaCode}
            onChange={handleTfaCodeChange}
            disabled={isPending}
            autoFocus
            required
          />

          <p className="text-xs text-muted-foreground sm:text-sm">
            Enter the six-digit code from your authenticator app.
          </p>
        </div>
      )}

      <div className="flex flex-wrap items-center justify-between gap-x-4 gap-y-2 text-sm">
        <label className="flex min-h-10 items-center gap-2 text-muted-foreground">
          <input
            type="checkbox"
            checked={rememberMe}
            onChange={(event) => setRememberMe(event.target.checked)}
            disabled={isPending}
            className="size-4 shrink-0 accent-primary"
          />

          <span>Remember me</span>
        </label>

        <TextLink href="/forgot-password">Forgot password?</TextLink>
      </div>

      {error && (
        <p
          role="alert"
          className="rounded-xl bg-muted px-3 py-2 text-sm text-muted-foreground sm:px-4 sm:py-3"
        >
          {error}
        </p>
      )}

      <Button type="submit" size="lg" className="w-full" disabled={!canSubmit}>
        {isPending ? 'Signing in...' : 'Sign in'}
      </Button>

      {requiresEmailVerification && (
        <div className="space-y-1.5 text-center text-sm">
          <p className="text-muted-foreground">
            Please confirm your email address to continue.
          </p>

          <TextLink href="/resend-verification">
            {"Didn't receive the email?"}
          </TextLink>
        </div>
      )}
    </form>
  );
}
