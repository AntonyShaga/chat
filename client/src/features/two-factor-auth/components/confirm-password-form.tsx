import type { FormEvent } from 'react';
import { Button, Input } from '@/components/ui';

type ConfirmPasswordFormProps = {
  currentPassword: string;
  isPending: boolean;
  error: string;
  onPasswordChange: (value: string) => void;
  onSubmit: (event: FormEvent<HTMLFormElement>) => void;
  onCancel: () => void;
};

export function ConfirmPasswordForm({
  currentPassword,
  isPending,
  error,
  onPasswordChange,
  onSubmit,
  onCancel,
}: ConfirmPasswordFormProps) {
  return (
    <form className="flex flex-col gap-5 border-t pt-5" onSubmit={onSubmit}>
      <div>
        <h3 className="text-sm font-medium sm:text-base">
          Confirm your password
        </h3>

        <p className="mt-1.5 text-sm leading-relaxed text-muted-foreground sm:text-base">
          Enter your current password before setting up an authenticator.
        </p>
      </div>

      <Input
        id="tfa-current-password"
        name="currentPassword"
        label="Current password"
        type="password"
        value={currentPassword}
        onChange={(event) => onPasswordChange(event.target.value)}
        autoComplete="current-password"
        disabled={isPending}
        error={error || undefined}
        required
      />

      <div className="flex justify-end gap-2">
        <Button variant="outline" onClick={onCancel} disabled={isPending}>
          Cancel
        </Button>

        <Button type="submit" disabled={!currentPassword || isPending}>
          Continue
        </Button>
      </div>
    </form>
  );
}
