import { ResetPassword } from '@/features/reset-password';

type ResetPasswordPageProps = {
  searchParams: Promise<{
    token?: string | string[];
  }>;
};

export default async function ResetPasswordPage({
  searchParams,
}: ResetPasswordPageProps) {
  const { token } = await searchParams;

  const resetToken = typeof token === 'string' && token.trim() ? token : null;

  return (
    <ResetPassword key={resetToken ?? 'missing-token'} token={resetToken} />
  );
}
