import { generateTfa } from '@/lib/server/auth-security';

export async function POST(request: Request) {
    const { currentPassword } = await request.json();

    if (typeof currentPassword !== 'string' || !currentPassword) {
        return Response.json(
            { message: 'Current password is required' },
            { status: 400 },
        );
    }

    const response = await generateTfa(currentPassword);

    return new Response(response.body, {
        status: response.status,
        headers: {
            'Content-Type':
                response.headers.get('Content-Type') ?? 'application/json',
            'Cache-Control': 'no-store',
        },
    });
}


