import { confirmTfa } from '@/lib/server/auth-security';

export async function POST(request: Request) {
    const { code } = await request.json();

    if (typeof code !== 'string' || !/^\d{6}$/.test(code)) {
        return Response.json(
            { message: 'A six-digit verification code is required' },
            { status: 400 },
        );
    }

    const response = await confirmTfa(code);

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
