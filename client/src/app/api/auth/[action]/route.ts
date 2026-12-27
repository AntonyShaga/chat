import { NextRequest, NextResponse } from 'next/server';

const actions = new Set([
  'sign-in',
  'sign-up',
  'sign-out',
  'verify-email',
  'confirm-email-change',
  'google',
]);

const cookieOptions = {
  httpOnly: true,
  secure: process.env.NODE_ENV === 'production',
  sameSite: 'lax' as const,
  path: '/',
};

function clearCookies(response: NextResponse) {
  response.cookies.set('accessToken', '', {
    ...cookieOptions,
    maxAge: 0,
  });
  response.cookies.set('refreshToken', '', {
    ...cookieOptions,
    maxAge: 0,
  });
}

export async function POST(
  request: NextRequest,
  context: { params: Promise<{ action: string }> },
) {
  const { action } = await context.params;

  if (!actions.has(action)) {
    return NextResponse.json(
      { message: 'Unknown authentication action' },
      { status: 404 },
    );
  }

  if (request.headers.get('origin') !== request.nextUrl.origin) {
    return NextResponse.json(
      { message: 'Invalid request origin' },
      { status: 403 },
    );
  }

  const apiUrl = process.env.AUTH_API_URL;

  if (!apiUrl) {
    return NextResponse.json(
      { message: 'AUTH_API_URL is missing' },
      { status: 500 },
    );
  }

  let body: unknown;

  if (action !== 'sign-out') {
    try {
      body = await request.json();
    } catch {
      return NextResponse.json(
        { message: 'Invalid JSON body' },
        { status: 400 },
      );
    }
  }

  const headers = new Headers();
  const accessToken = request.cookies.get('accessToken')?.value;

  if (action === 'sign-out') {
    if (accessToken) {
      headers.set('Authorization', `Bearer ${accessToken}`);
    }
  } else {
    headers.set('Content-Type', 'application/json');
  }

  try {
    const upstream = await fetch(
      `${apiUrl.replace(/\/$/, '')}/authentication/${action}`,
      {
        method: 'POST',
        headers,
        body: action === 'sign-out' ? undefined : JSON.stringify(body),
        cache: 'no-store',
        signal: AbortSignal.timeout(15_000),
      },
    );

    const data = await upstream.json().catch(() => null);

    if (action === 'sign-out') {
      const response = NextResponse.json(
        upstream.ok
          ? { success: true }
          : { message: data?.message ?? 'Could not revoke session' },
        { status: upstream.ok ? 200 : upstream.status },
      );

      clearCookies(response);
      response.headers.set('Cache-Control', 'no-store');

      return response;
    }

    if (!upstream.ok) {
      return NextResponse.json(
        { message: data?.message ?? 'Authentication failed' },
        { status: upstream.status },
      );
    }

    const issuesTokens =
      action === 'sign-in' ||
      action === 'google' ||
      (action === 'verify-email' && data?.requiresSignIn === false);

    if (
      issuesTokens &&
      (typeof data?.accessToken !== 'string' ||
        typeof data?.refreshToken !== 'string')
    ) {
      return NextResponse.json(
        { message: 'Invalid authentication response' },
        { status: 502 },
      );
    }

    const response = NextResponse.json(
      action === 'verify-email'
        ? {
            message: data?.message,
            requiresSignIn: data?.requiresSignIn,
          }
        : { success: true },
      { status: upstream.status },
    );

    if (issuesTokens) {
      response.cookies.set('accessToken', data.accessToken, cookieOptions);
      response.cookies.set('refreshToken', data.refreshToken, cookieOptions);

      const userResponse = await fetch(
        `${process.env.NEXT_PUBLIC_API_URL}/auth/me`,
        {
          method: 'GET',
          headers: {
            Authorization: `Bearer ${data.accessToken}`,
          },
          cache: 'no-store',
        },
      );

      if (userResponse.ok) {
        const user = await userResponse.json();

        console.log(user);
      }
    }

    response.headers.set('Cache-Control', 'no-store');

    return response;
  } catch (error) {
    console.error('Authentication error:', error);
    const response = NextResponse.json(
      { message: 'Authentication server is unavailable' },
      { status: 502 },
    );

    if (action === 'sign-out') {
      clearCookies(response);
    }

    return response;
  }
}
