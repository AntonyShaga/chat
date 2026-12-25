'use client';

import {
  createContext,
  useState,
  type ReactNode,
  type Dispatch,
  type SetStateAction,
} from 'react';

import type { ChatProfile } from '@/types/chat';

type ChatProfileContextValue = {
  profile: ChatProfile | null;
  setProfile: Dispatch<SetStateAction<ChatProfile | null>>;
};

type ChatProfileProviderProps = {
  children: ReactNode;
  profile: ChatProfile;
};

export const ChatProfileContext = createContext<ChatProfileContextValue>({
  profile: null,
  setProfile: () => {},
});

export function ChatProfileProvider({
  children,
  profile: initialProfile,
}: ChatProfileProviderProps) {
  const [profile, setProfile] = useState<ChatProfile | null>(initialProfile);

  return (
    <ChatProfileContext.Provider value={{ profile, setProfile }}>
      {children}
    </ChatProfileContext.Provider>
  );
}
