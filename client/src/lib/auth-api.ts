type AuthAction =
  'sign-up' | 'sign-in' | 'sign-out' | 'verify-email' | 'google';

type VerifyEmailResponse = {
  requiresSignIn: boolean;
  message: string;
};

async function authPost(action: AuthAction, body?: object): Promise<Response> {
  const response = await fetch(`/api/auth/${action}`, {
    method: 'POST',
    credentials: 'same-origin',
    headers: body ? { 'Content-Type': 'application/json' } : undefined,
    body: body ? JSON.stringify(body) : undefined,
  });

  if (!response.ok) {
    const error = await response.json().catch(() => null);
    const message = error?.message;

    throw new Error(
      Array.isArray(message)
        ? message.join(', ')
        : (message ?? `HTTP ${response.status}`),
    );
  }

  return response;
}

export async function signUp(input: {
  name: string;
  email?: string;
  phone?: string;
  password: string;
}): Promise<void> {
  await authPost('sign-up', input);
}

export async function signIn(input: {
  email?: string;
  phone?: string;
  password: string;
  tfaCode?: string;
}): Promise<void> {
  await authPost('sign-in', input);
}

export async function signOut(): Promise<void> {
  await authPost('sign-out');
}

export async function verifyEmail(token: string): Promise<VerifyEmailResponse> {
  const response = await authPost('verify-email', { token });

  return response.json();
}

export async function googleAuth(input: {
  token: string;
  tfaCode?: string;
}): Promise<void> {
  await authPost('google', input);
}
