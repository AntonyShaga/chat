import type { FormEvent } from 'react';
import { Button, Input } from '@/components/ui';

type DisableTfaFormProps = {
  currentPassword: string;
  verificationCode: string;
  isPending: boolean;
  error: string;
  onPasswordChange: (value: string) => void;
  onCodeChange: (value: string) => void;
  onSubmit: (event: FormEvent<HTMLFormElement>) => void;
  onCancel: () => void;
};

export function DisableTfaForm({
  currentPassword,
  verificationCode,
  isPending,
  error,
  onPasswordChange,
  onCodeChange,
  onSubmit,
  onCancel,
}: DisableTfaFormProps) {
  return (
    <form className="flex flex-col gap-5 border-t pt-5" onSubmit={onSubmit}>
      <div>
        <h3 className="text-sm font-medium sm:text-base">
          Disable two-factor authentication
        </h3>

        <p className="mt-1.5 text-sm leading-relaxed text-muted-foreground sm:text-base">
          Enter your current password and a verification code from your
          authenticator app to disable two-factor authentication.
        </p>
      </div>

      <Input
        id="disable-tfa-password"
        name="currentPassword"
        label="Current password"
        type="password"
        value={currentPassword}
        onChange={(event) => onPasswordChange(event.target.value)}
        autoComplete="current-password"
        disabled={isPending}
        required
      />

      <Input
        id="disable-tfa-code"
        name="code"
        label="Six-digit verification code"
        type="text"
        inputMode="numeric"
        autoComplete="one-time-code"
        maxLength={6}
        pattern="[0-9]{6}"
        placeholder="000000"
        value={verificationCode}
        onChange={(event) =>
          onCodeChange(event.target.value.replace(/\D/g, '').slice(0, 6))
        }
        disabled={isPending}
        className="tracking-[0.3em] placeholder:text-muted-foreground/50"
        required
      />

      {error && (
        <p className="text-sm text-destructive" role="alert">
          {error}
        </p>
      )}

      <div className="flex justify-end gap-2">
        <Button variant="outline" onClick={onCancel} disabled={isPending}>
          Cancel
        </Button>

        <Button
          type="submit"
          disabled={
            !currentPassword || verificationCode.length !== 6 || isPending
          }
        >
          Disable 2FA
        </Button>
      </div>
    </form>
  );
}
