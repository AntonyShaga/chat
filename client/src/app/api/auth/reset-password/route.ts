import { NextRequest, NextResponse } from 'next/server';

import { resetPassword } from '@/lib/server/auth-security';

export async function POST(request: NextRequest) {
  let body: unknown;

  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ message: 'Invalid JSON body' }, { status: 400 });
  }

  if (!body || typeof body !== 'object') {
    return NextResponse.json(
      { message: 'Invalid request body' },
      { status: 400 },
    );
  }

  const { token, password, passwordConfirmation } = body as Record<
    string,
    unknown
  >;

  if (
    typeof token !== 'string' ||
    typeof password !== 'string' ||
    typeof passwordConfirmation !== 'string' ||
    !token.trim() ||
    !password ||
    !passwordConfirmation
  ) {
    return NextResponse.json(
      { message: 'Token and passwords are required' },
      { status: 400 },
    );
  }

  try {
    const response = await resetPassword(token, password, passwordConfirmation);

    return new Response(response.body, {
      status: response.status,
      headers: {
        'Content-Type':
          response.headers.get('Content-Type') ?? 'application/json',
        'Cache-Control': 'no-store',
      },
    });
  } catch {
    return NextResponse.json(
      { message: 'Authentication server is unavailable' },
      { status: 502 },
    );
  }
}
