import { NextRequest, NextResponse } from 'next/server';

export function GET(request: NextRequest) {
  const response = NextResponse.redirect(new URL('/sign-in', request.url));

  const cookieOptions = {
    httpOnly: true,
    secure: process.env.NODE_ENV === 'production',
    sameSite: 'lax' as const,
    path: '/',
    maxAge: 0,
  };

  response.cookies.set('accessToken', '', cookieOptions);
  response.cookies.set('refreshToken', '', cookieOptions);

  response.headers.set('Cache-Control', 'no-store');

  return response;
}
