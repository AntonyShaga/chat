import { NextRequest, NextResponse } from 'next/server';

const cookieOptions = {
  httpOnly: true,
  secure: process.env.NODE_ENV === 'production',
  sameSite: 'lax' as const,
  path: '/',
};

function unauthorized(message: string) {
  const response = NextResponse.json({ message }, { status: 401 });

  response.cookies.set('accessToken', '', {
    ...cookieOptions,
    maxAge: 0,
  });

  response.cookies.set('refreshToken', '', {
    ...cookieOptions,
    maxAge: 0,
  });

  response.headers.set('Cache-Control', 'no-store');

  return response;
}

export async function POST(request: NextRequest) {
  if (request.headers.get('origin') !== request.nextUrl.origin) {
    return NextResponse.json(
      { message: 'Invalid request origin' },
      { status: 403 },
    );
  }

  const refreshToken = request.cookies.get('refreshToken')?.value;

  if (!refreshToken) {
    return unauthorized('Refresh token is missing');
  }

  const apiUrl = process.env.AUTH_API_URL;

  if (!apiUrl) {
    return NextResponse.json(
      { message: 'AUTH_API_URL is missing' },
      { status: 500 },
    );
  }

  try {
    const upstream = await fetch(
      `${apiUrl.replace(/\/$/, '')}/authentication/refresh-tokens`,
      {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ refreshToken }),
        cache: 'no-store',
        signal: AbortSignal.timeout(15_000),
      },
    );

    const data = await upstream.json().catch(() => null);

    if (upstream.status === 401) {
      return unauthorized(data?.message ?? 'Session has expired');
    }

    if (!upstream.ok) {
      return NextResponse.json(
        { message: data?.message ?? 'Failed to refresh tokens' },
        { status: upstream.status },
      );
    }

    if (
      typeof data?.accessToken !== 'string' ||
      typeof data?.refreshToken !== 'string'
    ) {
      return NextResponse.json(
        { message: 'Invalid authentication response' },
        { status: 502 },
      );
    }

    const response = NextResponse.json({ success: true });

    response.cookies.set('accessToken', data.accessToken, cookieOptions);

    response.cookies.set('refreshToken', data.refreshToken, cookieOptions);

    response.headers.set('Cache-Control', 'no-store');

    return response;
  } catch {
    return NextResponse.json(
      { message: 'Authentication server is unavailable' },
      { status: 502 },
    );
  }
}
