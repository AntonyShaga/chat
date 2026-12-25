import { disableTfa } from '@/lib/server/auth-security';

export async function POST(request: Request) {
    const { currentPassword, code } = await request.json();

    if (typeof currentPassword !== 'string' || !currentPassword) {
        return Response.json(
            { message: 'Current password is required' },
            { status: 400 },
        );
    }

    if (typeof code !== 'string' || !/^\d{6}$/.test(code)) {
        return Response.json(
            { message: 'A six-digit verification code is required' },
            { status: 400 },
        );
    }

    const response = await disableTfa(currentPassword, code);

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
