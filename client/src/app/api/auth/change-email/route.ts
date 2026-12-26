import { changeEmail } from '@/lib/server/auth-security';

export async function POST(request: Request) {
  const { newEmail, currentPassword } = await request.json();

  if (
    typeof newEmail !== 'string' ||
    typeof currentPassword !== 'string' ||
    !newEmail.trim() ||
    !currentPassword
  ) {
    return Response.json(
      { message: 'New email and current password are required' },
      { status: 400 },
    );
  }

  const response = await changeEmail(
    newEmail.trim().toLowerCase(),
    currentPassword,
  );

  return new Response(response.body, {
    status: response.status,
    headers: {
      'Content-Type':
        response.headers.get('Content-Type') ?? 'application/json',
      'Cache-Control': 'no-store',
    },
  });
}
