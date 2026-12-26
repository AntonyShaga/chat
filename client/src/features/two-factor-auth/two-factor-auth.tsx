'use client';

import { useContext, useEffect, useState, type FormEvent } from 'react';

import { ChatProfileContext } from '@/app/chat-profile-provider';
import { Button } from '@/components/ui';
import { cn } from '@/lib/utils';

import { ConfirmPasswordForm } from './components/confirm-password-form';
import { SetupAuthenticatorForm } from './components/setup-authenticator-form';
import { DisableTfaForm } from './components/disable-tfa-form';

export function TwoFactorAuth() {
  const { profile, setProfile } = useContext(ChatProfileContext);

  const [isTfaFormOpen, setIsTfaFormOpen] = useState(false);
  const [currentPassword, setCurrentPassword] = useState('');
  const [verificationCode, setVerificationCode] = useState('');
  const [qrCode, setQrCode] = useState<Blob | null>(null);
  const [qrCodeUrl, setQrCodeUrl] = useState<string | null>(null);
  const [isPending, setIsPending] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    if (!qrCode) {
      setQrCodeUrl(null);
      return;
    }

    const url = URL.createObjectURL(qrCode);

    setQrCodeUrl(url);

    return () => URL.revokeObjectURL(url);
  }, [qrCode]);

  const handleCancel = () => {
    setIsTfaFormOpen(false);
    setCurrentPassword('');
    setVerificationCode('');
    setQrCode(null);
    setError('');
  };

  const handleGenerateTfa = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    if (!currentPassword || isPending) return;

    setIsPending(true);
    setError('');

    try {
      const response = await fetch('/api/auth/2fa/generate', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          currentPassword,
        }),
      });

      if (!response.ok) {
        const data = await response.json().catch(() => null);

        throw new Error(data?.message || 'Failed to generate QR code');
      }

      const blob = await response.blob();

      setQrCode(blob);
      setCurrentPassword('');
    } catch (error) {
      setError(error instanceof Error ? error.message : 'Something went wrong');
    } finally {
      setIsPending(false);
    }
  };

  const handleConfirmTfa = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    if (verificationCode.length !== 6 || isPending) return;

    setIsPending(true);
    setError('');

    try {
      const response = await fetch('/api/auth/2fa/confirm', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          code: verificationCode,
        }),
      });

      if (!response.ok) {
        const data = await response.json().catch(() => null);

        throw new Error(
          data?.message || 'Failed to enable two-factor authentication',
        );
      }

      setProfile((previous) =>
        previous ? { ...previous, isTfaEnabled: true } : previous,
      );

      handleCancel();
    } catch (error) {
      setError(error instanceof Error ? error.message : 'Something went wrong');
    } finally {
      setIsPending(false);
    }
  };

  const handleDisableTfa = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    if (!currentPassword || verificationCode.length !== 6 || isPending) {
      return;
    }

    setIsPending(true);
    setError('');

    try {
      const response = await fetch('/api/auth/2fa/disable', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          currentPassword,
          code: verificationCode,
        }),
      });

      if (!response.ok) {
        const data = await response.json().catch(() => null);

        throw new Error(
          data?.message || 'Failed to disable two-factor authentication',
        );
      }

      setProfile((previous) =>
        previous ? { ...previous, isTfaEnabled: false } : previous,
      );

      handleCancel();
    } catch (error) {
      setError(error instanceof Error ? error.message : 'Something went wrong');
    } finally {
      setIsPending(false);
    }
  };

  if (!profile) return null;

  const isTfaEnabled = profile.isTfaEnabled;

  const tfaStatusClassName = cn(
    'rounded-full px-3 py-1 text-xs font-medium',
    isTfaEnabled
      ? 'bg-primary/10 text-primary'
      : 'bg-muted text-muted-foreground',
  );

  return (
    <section className="flex flex-col gap-5 rounded-2xl border bg-card p-4 text-card-foreground sm:px-5 sm:py-5">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:gap-6">
        <div className="min-w-0 flex-1">
          <h3 className="text-sm font-medium sm:text-base">
            Two-factor authentication
          </h3>

          <p className="mt-1.5 text-sm leading-relaxed text-muted-foreground sm:text-base">
            Use a second verification step when signing in to add another layer
            of account protection.
          </p>
        </div>

        <div className="flex shrink-0 items-center gap-3">
          <span className={tfaStatusClassName}>
            {isTfaEnabled ? 'Enabled' : 'Disabled'}
          </span>

          <Button
            className="flex-1 sm:flex-none"
            disabled={isPending}
            onClick={() => setIsTfaFormOpen(true)}
          >
            {isTfaEnabled ? 'Disable 2FA' : 'Enable 2FA'}
          </Button>
        </div>
      </div>

      {isTfaEnabled && !isTfaFormOpen && (
        <p className="rounded-xl bg-muted px-4 py-3 text-sm leading-relaxed text-muted-foreground sm:text-base">
          Two-factor authentication is enabled for your account.
        </p>
      )}

      {!isTfaEnabled && isTfaFormOpen && !qrCode && (
        <ConfirmPasswordForm
          currentPassword={currentPassword}
          isPending={isPending}
          error={error}
          onPasswordChange={setCurrentPassword}
          onSubmit={handleGenerateTfa}
          onCancel={handleCancel}
        />
      )}

      {!isTfaEnabled && isTfaFormOpen && qrCode && qrCodeUrl && (
        <SetupAuthenticatorForm
          qrCodeUrl={qrCodeUrl}
          verificationCode={verificationCode}
          isPending={isPending}
          error={error}
          onCodeChange={setVerificationCode}
          onSubmit={handleConfirmTfa}
          onCancel={handleCancel}
        />
      )}

      {isTfaEnabled && isTfaFormOpen && (
        <DisableTfaForm
          currentPassword={currentPassword}
          verificationCode={verificationCode}
          isPending={isPending}
          error={error}
          onPasswordChange={setCurrentPassword}
          onCodeChange={setVerificationCode}
          onSubmit={handleDisableTfa}
          onCancel={handleCancel}
        />
      )}
    </section>
  );
}
