import type { FormEvent } from 'react';
import { Button, Input } from '@/components/ui';

type SetupAuthenticatorFormProps = {
  qrCodeUrl: string;
  verificationCode: string;
  isPending: boolean;
  error: string;
  onCodeChange: (value: string) => void;
  onSubmit: (event: FormEvent<HTMLFormElement>) => void;
  onCancel: () => void;
};

export function SetupAuthenticatorForm({
  qrCodeUrl,
  verificationCode,
  isPending,
  error,
  onCodeChange,
  onSubmit,
  onCancel,
}: SetupAuthenticatorFormProps) {
  return (
    <form className="flex flex-col gap-5 border-t pt-5" onSubmit={onSubmit}>
      <div>
        <h3 className="text-sm font-medium sm:text-base">
          Set up your authenticator
        </h3>

        <p className="mt-1.5 text-sm leading-relaxed text-muted-foreground sm:text-base">
          Scan this QR code using Google Authenticator, Microsoft Authenticator,
          or another compatible authenticator app.
        </p>
      </div>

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

      <Input
        id="tfa-verification-code"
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
        error={error || undefined}
        className="tracking-[0.3em] placeholder:text-muted-foreground/50"
        required
      />

      <div className="flex justify-end gap-2">
        <Button variant="outline" onClick={onCancel} disabled={isPending}>
          Cancel
        </Button>

        <Button
          type="submit"
          disabled={verificationCode.length !== 6 || isPending}
        >
          Confirm
        </Button>
      </div>
    </form>
  );
}
