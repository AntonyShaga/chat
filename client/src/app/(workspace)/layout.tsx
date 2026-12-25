import type { ReactNode } from 'react';

import WorkspaceLayout from '@/features/chat/workspace-layout';

import { getCurrentChatProfile } from '@/lib/server/chat-profile';
import { ChatProfileProvider } from '@/app/chat-profile-provider';

export default async function Layout({ children }: { children: ReactNode }) {
  const profile = await getCurrentChatProfile();
  console.log(profile);
  return (
    <ChatProfileProvider profile={profile}>
      <WorkspaceLayout>{children}</WorkspaceLayout>
    </ChatProfileProvider>
  );
}
