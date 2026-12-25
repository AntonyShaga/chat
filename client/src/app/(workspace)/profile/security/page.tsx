'use client';

import Link from 'next/link';
import {
  useContext,
  useEffect,
  useState,
  type FormEvent,
} from 'react';

import { ArrowLeftIcon } from '@/components/icons';
import { cn } from '@/lib/utils';
import { ChatProfileContext } from '@/app/chat-profile-provider';

export default function SecurityPage() {
  const { profile, setProfile } = useContext(ChatProfileContext);

  const [isTfaFormOpen, setIsTfaFormOpen] = useState(false);
  const [currentPassword, setCurrentPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);

  const [qrCode, setQrCode] = useState<Blob | null>(null);
  const [qrCodeUrl, setQrCodeUrl] = useState<string | null>(null);
  const [verificationCode, setVerificationCode] = useState('');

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
    setShowPassword(false);
    setQrCode(null);
    setQrCodeUrl(null);
    setVerificationCode('');
    setError('');
  };

  const handleGenerateTfa = async (
      event: FormEvent<HTMLFormElement>,
  ) => {
    event.preventDefault();

    if (!currentPassword || isPending) {
      return;
    }

    setIsPending(true);
    setError('');

    try {
      const response = await fetch('/api/auth/2fa/generate', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ currentPassword }),
      });

      if (!response.ok) {
        const data = await response.json().catch(() => null);

        throw new Error(
            data?.message || 'Failed to generate QR code',
        );
      }

      const qrCode = await response.blob();

      setQrCode(qrCode);
      setCurrentPassword('');
      setShowPassword(false);
    } catch (error) {
      setError(
          error instanceof Error
              ? error.message
              : 'Failed to generate QR code',
      );
    } finally {
      setIsPending(false);
    }
  };

  const handleConfirmTfa = async (
      event: FormEvent<HTMLFormElement>,
  ) => {
    event.preventDefault();

    if (verificationCode.length !== 6 || isPending) {
      return;
    }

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
            data?.message || 'Failed to confirm two-factor authentication',
        );
      }
      setProfile((prev) =>
          prev ? { ...prev, isTfaEnabled: true } : prev,
      );
      handleCancel();
    } catch (error) {
      setError(
          error instanceof Error
              ? error.message
              : 'Failed to confirm two-factor authentication',
      );
    } finally {
      setIsPending(false);
    }
  };

  const handleDisableTfa = async (
      event: FormEvent<HTMLFormElement>,
  ) => {
    event.preventDefault();

    if (
        !currentPassword ||
        verificationCode.length !== 6 ||
        isPending
    ) {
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
      setProfile((prev) =>
          prev ? { ...prev, isTfaEnabled: false } : prev,
      );

      handleCancel();
      handleCancel();
    } catch (error) {
      setError(
          error instanceof Error
              ? error.message
              : 'Failed to disable two-factor authentication',
      );
    } finally {
      setIsPending(false);
    }
  };

  if (!profile) {
    return null;
  }

  const email = profile.email;
  const phone = profile.phone;
  const isTfaEnabled = profile.isTfaEnabled;

  const emailClassName = cn(
      'mt-1 min-w-0 truncate text-sm text-muted-foreground sm:text-base',
      !email && 'italic',
  );

  const phoneClassName = cn(
      'mt-1 min-w-0 truncate text-sm text-muted-foreground sm:text-base',
      !phone && 'italic',
  );

  const tfaStatusClassName = cn(
      'rounded-full px-2.5 py-1 text-xs font-normal',
      isTfaEnabled
          ? 'bg-primary/10 text-primary'
          : 'bg-muted text-muted-foreground',
  );

  return (
      <>
        <header className="relative flex min-h-14 shrink-0 items-center justify-center border-b px-14 lg:min-h-16 lg:justify-start lg:gap-3 lg:px-8">
          <Link
              aria-label="Back to profile"
              className="absolute left-14 flex size-9 items-center justify-center rounded-lg text-muted-foreground transition hover:bg-muted hover:text-foreground lg:static"
              href="/profile"
          >
            <ArrowLeftIcon className="size-5" />
          </Link>

          <h1 className="truncate text-base font-semibold sm:text-lg">
            Security settings
          </h1>
        </header>

        <section className="min-h-0 flex-1 overflow-y-auto px-4 py-5 sm:px-6 sm:py-6 lg:px-8 lg:py-8">
          <div className="mx-auto w-full max-w-3xl">
            <div className="text-center sm:text-left">
              <h2 className="text-xl font-semibold sm:text-2xl">
                Keep your account secure
              </h2>

              <p className="mt-1.5 text-sm text-muted-foreground sm:mt-2 sm:text-base">
                Manage your password and account identifiers.
              </p>
            </div>

            <div className="mt-5 space-y-3 sm:mt-6 sm:space-y-4 lg:mt-8">
              {/* Password */}

              <section className="flex flex-col gap-4 rounded-2xl border bg-card p-4 text-card-foreground sm:flex-row sm:items-center sm:gap-6 sm:px-6 sm:py-5">
                <div className="min-w-0 flex-1">
                  <h3 className="text-sm font-medium sm:text-base">
                    Password
                  </h3>

                  <p className="mt-1 text-sm text-muted-foreground sm:text-base">
                    Password authentication will be available later.
                  </p>
                </div>

                <Link
                    className="flex min-h-10 w-full shrink-0 items-center justify-center rounded-xl border px-4 py-2 text-sm font-medium transition hover:bg-muted sm:w-auto sm:px-5 sm:py-3 sm:text-base"
                    href="/profile/security/password"
                >
                  Change password
                </Link>
              </section>

              {/* Email address */}

              <section className="flex flex-col gap-4 rounded-2xl border bg-card p-4 text-card-foreground sm:flex-row sm:items-center sm:gap-6 sm:px-6 sm:py-5">
                <div className="min-w-0 flex-1">
                  <h3 className="text-sm font-medium sm:text-base">
                    Email address
                  </h3>

                  <p className={emailClassName}>
                    {email ?? 'Not added'}
                  </p>
                </div>

                <button
                    className="min-h-10 w-full shrink-0 cursor-not-allowed rounded-xl border px-4 py-2 text-sm font-medium text-muted-foreground opacity-60 sm:w-auto sm:px-5 sm:py-3 sm:text-base"
                    disabled
                    title="Available after authentication is connected"
                    type="button"
                >
                  {email ? 'Change email' : 'Add email'}
                </button>
              </section>

              {/* Phone number */}

              <section className="flex flex-col gap-4 rounded-2xl border bg-card p-4 text-card-foreground sm:flex-row sm:items-center sm:gap-6 sm:px-6 sm:py-5">
                <div className="min-w-0 flex-1">
                  <h3 className="text-sm font-medium sm:text-base">
                    Phone number
                  </h3>

                  <p className={phoneClassName}>
                    {phone ?? 'Not added'}
                  </p>
                </div>

                <button
                    className="min-h-10 w-full shrink-0 cursor-not-allowed rounded-xl border px-4 py-2 text-sm font-medium text-muted-foreground opacity-60 sm:w-auto sm:px-5 sm:py-3 sm:text-base"
                    disabled
                    title="Available after authentication is connected"
                    type="button"
                >
                  {phone ? 'Change phone' : 'Add phone'}
                </button>
              </section>

              {/* Two-factor authentication */}

              <section className="flex flex-col gap-5 rounded-2xl border bg-card p-4 text-card-foreground sm:px-5 sm:py-5">
                <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:gap-6">
                  <div className="min-w-0 flex-1">
                    <h3 className="text-sm font-medium sm:text-base">
                      Two-factor authentication
                    </h3>

                    <p className="mt-1.5 text-sm leading-relaxed text-muted-foreground sm:text-base">
                      Use a second verification step when signing in to add
                      another layer of account protection.
                    </p>
                  </div>

                  <div className="flex shrink-0 items-center gap-3">
                  <span className={tfaStatusClassName}>
                    {isTfaEnabled ? 'Enabled' : 'Disabled'}
                  </span>

                    <button
                        className="flex min-h-10 flex-1 items-center justify-center whitespace-nowrap rounded-xl bg-primary px-4 py-2 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90 disabled:opacity-60 sm:flex-none sm:px-5 sm:py-3 sm:text-base"
                        type="button"
                        disabled={isPending}
                        onClick={() => setIsTfaFormOpen(true)}
                    >
                      {isTfaEnabled ? 'Disable 2FA' : 'Enable 2FA'}
                    </button>
                  </div>
                </div>

                {/* Enabled status */}

                {isTfaEnabled && !isTfaFormOpen && (
                    <p className="rounded-xl bg-muted px-4 py-3 text-sm leading-relaxed text-muted-foreground sm:text-base">
                      Two-factor authentication is enabled for your account.
                    </p>
                )}

                {/* Enable 2FA — Step 1: Confirm password */}

                {!isTfaEnabled && isTfaFormOpen && !qrCode && (
                    <form
                        className="flex flex-col gap-5 border-t pt-5"
                        onSubmit={handleGenerateTfa}
                    >
                      <div>
                        <h3 className="text-sm font-medium sm:text-base">
                          Confirm your password
                        </h3>

                        <p className="mt-1.5 text-sm leading-relaxed text-muted-foreground sm:text-base">
                          Enter your current password before setting up an
                          authenticator.
                        </p>
                      </div>

                      <div className="flex flex-col gap-2">
                        <label
                            htmlFor="tfa-current-password"
                            className="text-sm font-medium sm:text-base"
                        >
                          Current password
                        </label>

                        <div className="relative">
                          <input
                              id="tfa-current-password"
                              name="currentPassword"
                              type={showPassword ? 'text' : 'password'}
                              value={currentPassword}
                              onChange={(event) =>
                                  setCurrentPassword(event.target.value)
                              }
                              autoComplete="current-password"
                              disabled={isPending}
                              required
                              className="w-full rounded-xl border bg-background px-4 py-3 pr-16 text-sm text-foreground outline-none transition-colors focus:border-primary sm:text-base"
                          />

                          <button
                              type="button"
                              onClick={() =>
                                  setShowPassword((prev) => !prev)
                              }
                              className="absolute inset-y-0 right-0 px-3 text-sm text-muted-foreground transition-colors hover:text-foreground sm:text-base"
                          >
                            {showPassword ? 'Hide' : 'Show'}
                          </button>
                        </div>

                        {error && (
                            <p
                                className="text-sm text-destructive"
                                role="alert"
                            >
                              {error}
                            </p>
                        )}
                      </div>

                      <div className="flex justify-end gap-2">
                        <button
                            type="button"
                            onClick={handleCancel}
                            disabled={isPending}
                            className="rounded-xl border px-4 py-2 text-sm font-medium transition-colors hover:bg-muted disabled:opacity-60 sm:px-5 sm:py-3 sm:text-base"
                        >
                          Cancel
                        </button>

                        <button
                            type="submit"
                            disabled={!currentPassword || isPending}
                            className="rounded-xl bg-primary px-4 py-2 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90 disabled:cursor-not-allowed disabled:opacity-60 sm:px-5 sm:py-3 sm:text-base"
                        >
                          Continue
                        </button>
                      </div>
                    </form>
                )}

                {/* Enable 2FA — Step 2: Set up authenticator */}

                {!isTfaEnabled &&
                    isTfaFormOpen &&
                    qrCode &&
                    qrCodeUrl && (
                        <form
                            className="flex flex-col gap-5 border-t pt-5"
                            onSubmit={handleConfirmTfa}
                        >
                          <div>
                            <h3 className="text-sm font-medium sm:text-base">
                              Set up your authenticator
                            </h3>

                            <p className="mt-1.5 text-sm leading-relaxed text-muted-foreground sm:text-base">
                              Scan this QR code using Google Authenticator,
                              Microsoft Authenticator, or another compatible
                              authenticator app.
                            </p>
                          </div>

                          {/* QR code */}

                          <div className="flex flex-col items-center justify-center gap-4 rounded-2xl border bg-background px-4 py-6 sm:px-6 sm:py-8">
                            <div className="rounded-xl border bg-white p-2">
                              <img
                                  src={qrCodeUrl}
                                  alt="Two-factor authentication QR code"
                                  className="size-40 object-contain sm:size-48"
                              />
                            </div>

                            <p className="text-xs text-muted-foreground sm:text-sm">
                              Scan this QR code
                            </p>
                          </div>

                          {/* Verification code */}

                          <div className="flex flex-col gap-2">
                            <label
                                htmlFor="tfa-verification-code"
                                className="text-sm font-medium sm:text-base"
                            >
                              Six-digit verification code
                            </label>

                            <input
                                id="tfa-verification-code"
                                name="code"
                                type="text"
                                inputMode="numeric"
                                autoComplete="one-time-code"
                                maxLength={6}
                                pattern="[0-9]{6}"
                                placeholder="000000"
                                value={verificationCode}
                                onChange={(event) =>
                                    setVerificationCode(
                                        event.target.value
                                            .replace(/\D/g, '')
                                            .slice(0, 6),
                                    )
                                }
                                disabled={isPending}
                                required
                                className="w-full rounded-xl border bg-background px-4 py-3 text-sm tracking-[0.3em] text-foreground outline-none transition-colors placeholder:text-muted-foreground/50 focus:border-primary sm:text-base"
                            />

                            {error && (
                                <p
                                    className="text-sm text-destructive"
                                    role="alert"
                                >
                                  {error}
                                </p>
                            )}
                          </div>

                          <div className="flex justify-end gap-2">
                            <button
                                type="button"
                                onClick={handleCancel}
                                disabled={isPending}
                                className="rounded-xl border px-4 py-2 text-sm font-medium transition-colors hover:bg-muted disabled:opacity-60 sm:px-5 sm:py-3 sm:text-base"
                            >
                              Cancel
                            </button>

                            <button
                                type="submit"
                                disabled={
                                    verificationCode.length !== 6 || isPending
                                }
                                className="rounded-xl bg-primary px-4 py-2 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90 disabled:cursor-not-allowed disabled:opacity-60 sm:px-5 sm:py-3 sm:text-base"
                            >
                              Confirm
                            </button>
                          </div>
                        </form>
                    )}

                {/* Disable 2FA */}

                {isTfaEnabled && isTfaFormOpen && (
                    <form
                        className="flex flex-col gap-5 border-t pt-5"
                        onSubmit={handleDisableTfa}
                    >
                      <div>
                        <h3 className="text-sm font-medium sm:text-base">
                          Disable two-factor authentication
                        </h3>

                        <p className="mt-1.5 text-sm leading-relaxed text-muted-foreground sm:text-base">
                          Enter your current password and a verification
                          code from your authenticator app to disable
                          two-factor authentication.
                        </p>
                      </div>

                      {/* Current password */}

                      <div className="flex flex-col gap-2">
                        <label
                            htmlFor="disable-tfa-password"
                            className="text-sm font-medium sm:text-base"
                        >
                          Current password
                        </label>

                        <div className="relative">
                          <input
                              id="disable-tfa-password"
                              name="currentPassword"
                              type={showPassword ? 'text' : 'password'}
                              value={currentPassword}
                              onChange={(event) =>
                                  setCurrentPassword(event.target.value)
                              }
                              autoComplete="current-password"
                              disabled={isPending}
                              required
                              className="w-full rounded-xl border bg-background px-4 py-3 pr-16 text-sm text-foreground outline-none transition-colors focus:border-primary sm:text-base"
                          />

                          <button
                              type="button"
                              onClick={() =>
                                  setShowPassword((prev) => !prev)
                              }
                              className="absolute inset-y-0 right-0 px-3 text-sm text-muted-foreground transition-colors hover:text-foreground sm:text-base"
                          >
                            {showPassword ? 'Hide' : 'Show'}
                          </button>
                        </div>
                      </div>

                      {/* Verification code */}

                      <div className="flex flex-col gap-2">
                        <label
                            htmlFor="disable-tfa-code"
                            className="text-sm font-medium sm:text-base"
                        >
                          Six-digit verification code
                        </label>

                        <input
                            id="disable-tfa-code"
                            name="code"
                            type="text"
                            inputMode="numeric"
                            autoComplete="one-time-code"
                            maxLength={6}
                            pattern="[0-9]{6}"
                            placeholder="000000"
                            value={verificationCode}
                            onChange={(event) =>
                                setVerificationCode(
                                    event.target.value
                                        .replace(/\D/g, '')
                                        .slice(0, 6),
                                )
                            }
                            disabled={isPending}
                            required
                            className="w-full rounded-xl border bg-background px-4 py-3 text-sm tracking-[0.3em] text-foreground outline-none transition-colors placeholder:text-muted-foreground/50 focus:border-primary sm:text-base"
                        />
                      </div>

                      {error && (
                          <p
                              className="text-sm text-destructive"
                              role="alert"
                          >
                            {error}
                          </p>
                      )}

                      <div className="flex justify-end gap-2">
                        <button
                            type="button"
                            onClick={handleCancel}
                            disabled={isPending}
                            className="rounded-xl border px-4 py-2 text-sm font-medium transition-colors hover:bg-muted disabled:opacity-60 sm:px-5 sm:py-3 sm:text-base"
                        >
                          Cancel
                        </button>

                        <button
                            type="submit"
                            disabled={
                                !currentPassword ||
                                verificationCode.length !== 6 ||
                                isPending
                            }
                            className="rounded-xl bg-primary px-4 py-2 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90 disabled:cursor-not-allowed disabled:opacity-60 sm:px-5 sm:py-3 sm:text-base"
                        >
                          Disable 2FA
                        </button>
                      </div>
                    </form>
                )}
              </section>
            </div>
          </div>
        </section>
      </>
  );
}
