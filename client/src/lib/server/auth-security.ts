import 'server-only';

import { cookies } from 'next/headers';

export async function generateTfa(currentPassword: string): Promise<Response> {
  const cookieStore = await cookies();
  const accessToken = cookieStore.get('accessToken')?.value;

  if (!accessToken) {
    return Response.json({ message: 'Unauthorized' }, { status: 401 });
  }

  return fetch(`${process.env.AUTH_API_URL}/authentication/2fa/generate`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${accessToken}`,
    },
    body: JSON.stringify({ currentPassword }),
    cache: 'no-store',
  });
}

export async function confirmTfa(code: string): Promise<Response> {
  const cookieStore = await cookies();
  const accessToken = cookieStore.get('accessToken')?.value;

  if (!accessToken) {
    return Response.json({ message: 'Unauthorized' }, { status: 401 });
  }

  return fetch(`${process.env.AUTH_API_URL}/authentication/2fa/confirm`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${accessToken}`,
    },
    body: JSON.stringify({ code }),
    cache: 'no-store',
  });
}

export async function disableTfa(
  currentPassword: string,
  code: string,
): Promise<Response> {
  const cookieStore = await cookies();
  const accessToken = cookieStore.get('accessToken')?.value;

  if (!accessToken) {
    return Response.json({ message: 'Unauthorized' }, { status: 401 });
  }

  return fetch(`${process.env.AUTH_API_URL}/authentication/2fa/disable`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${accessToken}`,
    },
    body: JSON.stringify({ currentPassword, code }),
    cache: 'no-store',
  });
}
export async function changePassword(
  currentPassword: string,
  newPassword: string,
  passwordConfirmation: string,
): Promise<Response> {
  const cookieStore = await cookies();
  const accessToken = cookieStore.get('accessToken')?.value;

  if (!accessToken) {
    return Response.json({ message: 'Unauthorized' }, { status: 401 });
  }

  return fetch(`${process.env.AUTH_API_URL}/authentication/change-password`, {
    method: 'PATCH',
    headers: {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${accessToken}`,
    },
    body: JSON.stringify({
      currentPassword,
      newPassword,
      passwordConfirmation,
    }),
    cache: 'no-store',
  });
}

export async function changeEmail(
  newEmail: string,
  currentPassword: string,
): Promise<Response> {
  const cookieStore = await cookies();
  const accessToken = cookieStore.get('accessToken')?.value;

  if (!accessToken) {
    return Response.json({ message: 'Unauthorized' }, { status: 401 });
  }

  return fetch(`${process.env.AUTH_API_URL}/authentication/change-email`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${accessToken}`,
    },
    body: JSON.stringify({
      newEmail,
      currentPassword,
    }),
    cache: 'no-store',
  });
}
export async function forgotPassword(email: string): Promise<Response> {
  return fetch(`${process.env.AUTH_API_URL}/authentication/forgot-password`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({ email }),
    cache: 'no-store',
  });
}
export async function resetPassword(
  token: string,
  password: string,
  passwordConfirmation: string,
): Promise<Response> {
  return fetch(`${process.env.AUTH_API_URL}/authentication/reset-password`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      token,
      password,
      passwordConfirmation,
    }),
    cache: 'no-store',
  });
}
export async function resendVerification(email: string): Promise<Response> {
  return fetch(
    `${process.env.AUTH_API_URL}/authentication/resend-verification`,
    {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ email }),
      cache: 'no-store',
    },
  );
}
