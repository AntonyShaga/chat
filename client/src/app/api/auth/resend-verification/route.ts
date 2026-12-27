import { NextRequest, NextResponse } from 'next/server';
import { resendVerification } from '@/lib/server/auth-security';

export async function POST(request: NextRequest) {
  const body = await request.json().catch(() => null);

  if (typeof body?.email !== 'string' || !body.email.trim()) {
    return NextResponse.json({ message: 'Email is required' }, { status: 400 });
  }

  const email = body.email.trim().toLowerCase();

  try {
    const upstream = await resendVerification(email);

    return new NextResponse(await upstream.text(), {
      status: upstream.status,
      headers: {
        'Content-Type':
          upstream.headers.get('Content-Type') ?? 'application/json',
        'Cache-Control': 'no-store',
      },
    });
  } catch {
    return NextResponse.json(
      { message: 'Authentication service is unavailable' },
      { status: 502 },
    );
  }
}
