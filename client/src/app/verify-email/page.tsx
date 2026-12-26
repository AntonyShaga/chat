import { EmailConfirmation } from '@/features/email-confirmation';

export default async function VerifyEmailPage({
  searchParams,
}: {
  searchParams: Promise<{ token?: string | string[] }>;
}) {
  const params = await searchParams;

  const token = typeof params.token === 'string' ? params.token : '';

  return <EmailConfirmation token={token} action="verify-email" />;
}
