import { NextRequest, NextResponse } from 'next/server';

import { forgotPassword } from '@/lib/server/auth-security';

export async function POST(request: NextRequest) {
  try {
    const { email } = await request.json();

    if (typeof email !== 'string' || !email.trim()) {
      return NextResponse.json(
        { message: 'Email is required' },
        { status: 400 },
      );
    }

    const response = await forgotPassword(email.trim().toLowerCase());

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
      { message: 'Unable to send reset instructions' },
      { status: 500 },
    );
  }
}
