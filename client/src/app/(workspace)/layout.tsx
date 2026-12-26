import type { ReactNode } from 'react';

import WorkspaceLayout from '@/features/chat/workspace-layout';

import { getCurrentChatProfile } from '@/lib/server/chat-profile';
import { getCurrentAuthProfile } from '@/lib/server/auth-profile';
import { ChatProfileProvider } from '@/app/chat-profile-provider';

export default async function Layout({ children }: { children: ReactNode }) {
  const [chatProfile, authProfile] = await Promise.all([
    getCurrentChatProfile(),
    getCurrentAuthProfile(),
  ]);

  const profile = {
    ...chatProfile,
    email: authProfile.email,
    phone: authProfile.phone,
    isTfaEnabled: authProfile.isTfaEnabled,
  };

  return (
    <ChatProfileProvider profile={profile}>
      <WorkspaceLayout>{children}</WorkspaceLayout>
    </ChatProfileProvider>
  );
}
