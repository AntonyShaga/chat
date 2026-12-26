import { NextRequest, NextResponse } from 'next/server';
import { refreshTokens } from '@/lib/server/refresh-tokens';

const cookieOptions = {
  httpOnly: true,
  secure: process.env.NODE_ENV === 'production',
  sameSite: 'lax' as const,
  path: '/',
};

function isTokenExpired(token: string): boolean {
  try {
    const payload = JSON.parse(
      Buffer.from(token.split('.')[1], 'base64url').toString(),
    );

    return (
      typeof payload.exp !== 'number' ||
      payload.exp <= Math.floor(Date.now() / 1000)
    );
  } catch {
    return true;
  }
}

function redirectToSignIn(request: NextRequest) {
  const response = NextResponse.redirect(new URL('/sign-in', request.url));

  response.cookies.set('accessToken', '', {
    ...cookieOptions,
    maxAge: 0,
  });

  response.cookies.set('refreshToken', '', {
    ...cookieOptions,
    maxAge: 0,
  });

  return response;
}

export async function proxy(request: NextRequest) {
  const accessToken = request.cookies.get('accessToken')?.value;
  const refreshToken = request.cookies.get('refreshToken')?.value;

  if (accessToken && !isTokenExpired(accessToken)) {
    return NextResponse.next();
  }

  if (!refreshToken) {
    return redirectToSignIn(request);
  }

  try {
    const upstream = await refreshTokens(refreshToken);

    if (upstream.status === 401) {
      return redirectToSignIn(request);
    }

    if (!upstream.ok) {
      return new NextResponse('Unable to refresh session', {
        status: 503,
      });
    }

    const data = await upstream.json();

    if (
      typeof data?.accessToken !== 'string' ||
      typeof data?.refreshToken !== 'string'
    ) {
      return new NextResponse('Invalid authentication response', {
        status: 502,
      });
    }

    request.cookies.set('accessToken', data.accessToken);
    request.cookies.set('refreshToken', data.refreshToken);

    const response = NextResponse.next({
      request: {
        headers: request.headers,
      },
    });

    response.cookies.set('accessToken', data.accessToken, cookieOptions);

    response.cookies.set('refreshToken', data.refreshToken, cookieOptions);

    response.headers.set('Cache-Control', 'no-store');

    return response;
  } catch {
    return new NextResponse('Authentication service unavailable', {
      status: 503,
    });
  }
}

export const config = {
  matcher: ['/chat/:path*', '/profile/:path*'],
};
