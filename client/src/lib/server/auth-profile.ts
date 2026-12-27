import 'server-only';

import { cache } from 'react';
import { cookies } from 'next/headers';
import { redirect } from 'next/navigation';
import { AuthProfile } from '@/types/chat';

export const getCurrentAuthProfile = cache(async (): Promise<AuthProfile> => {
  const cookieStore = await cookies();
  const accessToken = cookieStore.get('accessToken')?.value;

  if (!accessToken) {
    redirect('/api/auth/clear-session');
  }

  const response = await fetch(`${process.env.AUTH_API_URL}/users/me`, {
    headers: {
      Authorization: `Bearer ${accessToken}`,
    },
    cache: 'no-store',
  });

  if (response.status === 401) {
    redirect('/api/auth/clear-session');
  }

  console.log('Auth Service status:', response.status);

  if (!response.ok) {
    console.log('Auth Service response:', await response.text());

    throw new Error('Failed to load auth profile');
  }

  return response.json();
});
