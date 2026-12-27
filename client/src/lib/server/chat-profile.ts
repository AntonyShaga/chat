import 'server-only';

import { cache } from 'react';
import { cookies } from 'next/headers';
import { redirect } from 'next/navigation';

import type { ChatProfile } from '@/types/chat';

export const getCurrentChatProfile = cache(async (): Promise<ChatProfile> => {
  const cookieStore = await cookies();
  const accessToken = cookieStore.get('accessToken')?.value;

  if (!accessToken) {
    redirect('/api/auth/clear-session');
  }

  const response = await fetch(
    `${process.env.NEXT_PUBLIC_API_URL}/chat-profiles/me`,
    {
      headers: {
        Authorization: `Bearer ${accessToken}`,
      },
      cache: 'no-store',
    },
  );

  if (response.status === 401) {
    redirect('/api/auth/clear-session');
  }
  console.log('Chat Service status:', response.status);

  if (!response.ok) {
    console.log('Chat Service response:', await response.text());

    throw new Error('Failed to load chat profile');
  }

  return response.json();
});
