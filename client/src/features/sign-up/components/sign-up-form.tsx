'use client';

import { useState, type FormEvent } from 'react';

import { cn } from '@/lib/utils';
import { signUp } from '@/lib/auth-api';
import { isPasswordValid } from '@/lib/password-validation';

import { Button, Input, TextLink, PasswordRequirements } from '@/components/ui';

type IdentifierType = 'email' | 'phone';

export function SignUpForm() {
  const [displayName, setDisplayName] = useState('');
  const [identifierType, setIdentifierType] = useState<IdentifierType>('email');

  const [identifier, setIdentifier] = useState('');
  const [password, setPassword] = useState('');
  const [confirmedPassword, setConfirmedPassword] = useState('');

  const [error, setError] = useState('');
  const [isPending, setIsPending] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  const isEmailIdentifier = identifierType === 'email';
  const isFormDisabled = isPending || isSuccess;

  const passwordsMatch =
    confirmedPassword.length > 0 && password === confirmedPassword;

  const canSubmit =
    displayName.trim().length >= 2 &&
    identifier.trim().length > 0 &&
    isPasswordValid(password) &&
    passwordsMatch &&
    !isFormDisabled;

  function selectIdentifierType(type: IdentifierType) {
    setIdentifierType(type);
    setIdentifier('');
    setError('');
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    if (!canSubmit) return;

    const normalizedIdentifier = isEmailIdentifier
      ? identifier.trim().toLowerCase()
      : identifier.trim().replace(/[\s()-]/g, '');

    setError('');
    setIsPending(true);

    try {
      await signUp({
        name: displayName.trim(),
        ...(isEmailIdentifier
          ? { email: normalizedIdentifier }
          : { phone: normalizedIdentifier }),
        password,
      });

      setIsSuccess(true);
    } catch (error) {
      setError(
        error instanceof Error ? error.message : 'Failed to create account',
      );
    } finally {
      setIsPending(false);
    }
  }

  return (
    <form
      className="mt-4 space-y-3 sm:mt-5 sm:space-y-4"
      onSubmit={handleSubmit}
    >
      <Input
        label="Name"
        autoComplete="name"
        placeholder="Alex Morgan"
        minLength={2}
        maxLength={50}
        required
        value={displayName}
        disabled={isFormDisabled}
        onChange={(event) => {
          setDisplayName(event.target.value);
          setError('');
        }}
      />

      <fieldset disabled={isFormDisabled}>
        <legend className="mb-1 text-sm font-medium">
          Create account with
        </legend>

        <div className="grid grid-cols-2 rounded-xl bg-muted p-1">
          <Button
            type="button"
            variant="ghost"
            aria-pressed={isEmailIdentifier}
            className={cn(
              'min-h-9 rounded-lg',
              isEmailIdentifier
                ? 'bg-card font-medium text-primary shadow-sm'
                : 'text-muted-foreground hover:text-foreground',
            )}
            onClick={() => selectIdentifierType('email')}
          >
            Email
          </Button>

          <Button
            type="button"
            variant="ghost"
            aria-pressed={!isEmailIdentifier}
            className={cn(
              'min-h-9 rounded-lg',
              !isEmailIdentifier
                ? 'bg-card font-medium text-primary shadow-sm'
                : 'text-muted-foreground hover:text-foreground',
            )}
            onClick={() => selectIdentifierType('phone')}
          >
            Phone
          </Button>
        </div>
      </fieldset>

      <Input
        label={isEmailIdentifier ? 'Email' : 'Phone number'}
        type={isEmailIdentifier ? 'email' : 'tel'}
        inputMode={isEmailIdentifier ? 'email' : 'tel'}
        autoComplete={isEmailIdentifier ? 'email' : 'tel'}
        placeholder={isEmailIdentifier ? 'you@company.com' : '+15065551234'}
        pattern={isEmailIdentifier ? undefined : String.raw`\+[1-9][0-9]{7,14}`}
        required
        value={identifier}
        disabled={isFormDisabled}
        onChange={(event) => {
          setIdentifier(event.target.value);
          setError('');
        }}
      />

      <Input
        label="Password"
        type="password"
        autoComplete="new-password"
        placeholder="Create a password"
        required
        value={password}
        disabled={isFormDisabled}
        onChange={(event) => {
          setPassword(event.target.value);
          setError('');
        }}
      />

      <PasswordRequirements password={password} />

      <Input
        label="Confirm password"
        type="password"
        autoComplete="new-password"
        placeholder="Repeat your password"
        required
        value={confirmedPassword}
        disabled={isFormDisabled}
        error={
          confirmedPassword.length > 0 && !passwordsMatch
            ? 'Passwords do not match.'
            : undefined
        }
        onChange={(event) => {
          setConfirmedPassword(event.target.value);
          setError('');
        }}
      />

      {error && (
        <p
          role="alert"
          className="rounded-xl border border-destructive/20 bg-destructive/10 p-3 text-sm text-destructive"
        >
          {error}
        </p>
      )}

      <Button type="submit" size="lg" className="w-full" disabled={!canSubmit}>
        {isPending ? 'Creating account...' : 'Create account'}
      </Button>

      {isSuccess && (
        <div className="space-y-3 text-center">
          <p
            role="status"
            className="rounded-xl bg-muted px-3 py-2 text-sm text-muted-foreground"
          >
            {isEmailIdentifier
              ? 'Account created. Check your email to confirm your address.'
              : 'Account created. You can now sign in.'}
          </p>

          {isEmailIdentifier && (
            <p className="text-sm">
              <TextLink href="/resend-verification">
                {"Didn't receive the email?"}
              </TextLink>
            </p>
          )}
        </div>
      )}
    </form>
  );
}
