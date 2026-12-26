import { changePassword } from '@/lib/server/auth-security';

export async function PATCH(request: Request) {
  const { currentPassword, newPassword, passwordConfirmation } =
    await request.json();

  if (
    typeof currentPassword !== 'string' ||
    typeof newPassword !== 'string' ||
    typeof passwordConfirmation !== 'string' ||
    !currentPassword ||
    !newPassword ||
    !passwordConfirmation
  ) {
    return Response.json(
      { message: 'All password fields are required' },
      { status: 400 },
    );
  }

  const response = await changePassword(
    currentPassword,
    newPassword,
    passwordConfirmation,
  );

  if (response.status === 204) {
    return new Response(null, { status: 204 });
  }

  return new Response(response.body, {
    status: response.status,
    headers: {
      'Content-Type':
        response.headers.get('Content-Type') ?? 'application/json',
      'Cache-Control': 'no-store',
    },
  });
}
