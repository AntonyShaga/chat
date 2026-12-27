import Link from 'next/link';

type ResendVerificationSuccessProps = {
  email: string;
  onReset: () => void;
};

export function ResendVerificationSuccess({
  email,
  onReset,
}: ResendVerificationSuccessProps) {
  return (
    <div className="grid gap-4">
      <div className="rounded-xl border border-border bg-muted/40 px-3.5 py-3">
        <p className="break-all text-center text-sm font-medium">{email}</p>
      </div>

      <p className="text-center text-sm leading-6 text-muted-foreground">
        If you receive an email, follow the verification link to confirm your
        account. Remember to check your spam or junk folder.
      </p>

      <Link
        href="/sign-in"
        className="flex h-11 items-center justify-center rounded-xl bg-primary px-4 text-sm font-medium text-primary-foreground transition hover:opacity-90"
      >
        Back to sign in
      </Link>

      <button
        type="button"
        onClick={onReset}
        className="text-sm font-medium text-muted-foreground transition hover:text-foreground"
      >
        Use a different email address
      </button>
    </div>
  );
}
