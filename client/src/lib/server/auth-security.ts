import 'server-only';

import { cookies } from 'next/headers';

export async function generateTfa(currentPassword: string): Promise<Response> {
    const cookieStore = await cookies();
    const accessToken = cookieStore.get('accessToken')?.value;

    if (!accessToken) {
        return Response.json(
            { message: 'Unauthorized' },
            { status: 401 },
        );
    }

    return fetch(
        `${process.env.AUTH_API_URL}/authentication/2fa/generate`,
        {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
                Authorization: `Bearer ${accessToken}`,
            },
            body: JSON.stringify({ currentPassword }),
            cache: 'no-store',
        },
    );
}

export async function confirmTfa(code: string): Promise<Response> {
    const cookieStore = await cookies();
    const accessToken = cookieStore.get('accessToken')?.value;

    if (!accessToken) {
        return Response.json(
            { message: 'Unauthorized' },
            { status: 401 },
        );
    }

    return fetch(
        `${process.env.AUTH_API_URL}/authentication/2fa/confirm`,
        {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
                Authorization: `Bearer ${accessToken}`,
            },
            body: JSON.stringify({ code }),
            cache: 'no-store',
        },
    );
}

export async function disableTfa(
    currentPassword: string,
    code: string,
): Promise<Response> {
    const cookieStore = await cookies();
    const accessToken = cookieStore.get('accessToken')?.value;

    if (!accessToken) {
        return Response.json(
            { message: 'Unauthorized' },
            { status: 401 },
        );
    }

    return fetch(
        `${process.env.AUTH_API_URL}/authentication/2fa/disable`,
        {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
                Authorization: `Bearer ${accessToken}`,
            },
            body: JSON.stringify({ currentPassword, code }),
            cache: 'no-store',
        },
    );
}
