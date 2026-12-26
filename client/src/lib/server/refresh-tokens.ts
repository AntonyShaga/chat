import 'server-only';

export async function refreshTokens(refreshToken: string): Promise<Response> {
  const apiUrl = process.env.AUTH_API_URL;

  if (!apiUrl) {
    throw new Error('AUTH_API_URL is missing');
  }

  return fetch(`${apiUrl.replace(/\/$/, '')}/authentication/refresh-tokens`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({ refreshToken }),
    cache: 'no-store',
    signal: AbortSignal.timeout(15_000),
  });
}
