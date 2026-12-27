import {
  HashIcon,
  LockIcon,
  PaperclipIcon,
  SearchIcon,
  SendIcon,
  UsersIcon,
} from '@/components/icons';

import { cn } from '@/lib/utils';
import { HuddleLogo } from '@/components/brand';

const rooms = [
  { name: 'general', active: true },
  { name: 'design-critique' },
  { name: 'product-launch', locked: true },
];

const avatarTones = {
  mint: 'bg-mint text-mint-foreground',
  sand: 'bg-sand text-sand-foreground',
  own: 'bg-primary/15 text-primary',
};

type PreviewAvatarProps = {
  initials: string;
  tone: keyof typeof avatarTones;
  className?: string;
};

function PreviewAvatar({ initials, tone, className }: PreviewAvatarProps) {
  return (
    <span
      className={cn(
        'flex size-7 shrink-0 items-center justify-center rounded-full text-[10px] font-semibold',
        avatarTones[tone],
        className,
      )}
    >
      {initials}
    </span>
  );
}

export function ChatPreview() {
  return (
    <figure
      role="img"
      aria-label="Preview of the huddle chat workspace: the general room shows messages from Maya Chen, Jordan Bell, and you, with public and private rooms listed in the sidebar."
      className="relative z-10 m-0 overflow-hidden rounded-[1.75rem] border border-border bg-card shadow-[0_46px_90px_-46px_var(--foreground),0_18px_40px_-28px_var(--foreground)]"
    >
      <div className="flex items-center gap-3 border-b border-border bg-card px-4 py-3 sm:px-5">
        <HuddleLogo compact size="sm" />

        <div className="hidden min-w-0 flex-1 items-center gap-2 rounded-lg border border-border bg-background px-3 py-1.5 text-xs text-muted-foreground sm:flex">
          <SearchIcon className="size-3.5 shrink-0" aria-hidden="true" />
          Search rooms
        </div>

        <div className="ml-auto flex shrink-0 items-center gap-1.5 rounded-full bg-accent/10 px-2.5 py-1 text-[11px] font-medium text-accent sm:ml-0">
          <span className="size-1.5 rounded-full bg-accent" />
          Connected
        </div>

        <PreviewAvatar initials="AL" tone="own" />
      </div>

      <div className="flex">
        {/* Room sidebar */}
        <aside className="hidden w-52 shrink-0 flex-col gap-0.5 border-r border-border bg-sidebar p-3 sm:flex lg:w-56">
          <p className="px-2 pb-1.5 pt-1 text-[10px] font-semibold uppercase tracking-[0.14em] text-muted-foreground">
            Your rooms
          </p>

          {rooms.map((room) => (
            <div
              key={room.name}
              className={cn(
                'flex items-center gap-2 rounded-lg px-2.5 py-1.5 text-xs',
                room.active
                  ? 'bg-primary/10 font-medium text-primary'
                  : 'text-muted-foreground',
              )}
            >
              <HashIcon className="size-3.5 shrink-0" aria-hidden="true" />

              <span className="truncate">{room.name}</span>

              {room.locked && (
                <LockIcon
                  className="ml-auto size-3 shrink-0"
                  aria-hidden="true"
                />
              )}
            </div>
          ))}

          <p className="px-2 pb-1.5 pt-4 text-[10px] font-semibold uppercase tracking-[0.14em] text-muted-foreground">
            Discover
          </p>

          <div className="flex items-center gap-2 rounded-lg px-2.5 py-1.5 text-xs text-muted-foreground">
            <HashIcon className="size-3.5 shrink-0" aria-hidden="true" />

            <span className="truncate">book-club</span>

            <span className="ml-auto text-[10px]">32</span>
          </div>

          <div className="mt-6 flex items-center gap-2 rounded-xl border border-border bg-card p-2">
            <PreviewAvatar initials="AL" tone="own" />

            <span className="min-w-0">
              <span className="block truncate text-xs font-medium text-foreground">
                Alex Morgan
              </span>

              <span className="block text-[10px] text-accent">Online</span>
            </span>
          </div>
        </aside>

        {/* Conversation */}
        <div className="flex min-w-0 flex-1 flex-col">
          <div className="flex items-center justify-between gap-3 border-b border-border px-4 py-3 sm:px-5">
            <div className="flex min-w-0 items-center gap-2.5">
              <span className="flex size-8 shrink-0 items-center justify-center rounded-lg bg-primary/10 text-primary">
                <HashIcon className="size-4" aria-hidden="true" />
              </span>

              <span className="min-w-0">
                <span className="block truncate text-sm font-semibold text-foreground">
                  general
                </span>

                <span className="block truncate text-[11px] text-muted-foreground">
                  A place for everyone to share updates.
                </span>
              </span>
            </div>

            <span className="flex shrink-0 items-center gap-1.5 rounded-full border border-border px-2.5 py-1 text-[11px] text-muted-foreground">
              <UsersIcon className="size-3.5" aria-hidden="true" />
              24
            </span>
          </div>

          {/* Mobile room switcher */}
          <div className="flex items-center gap-1.5 border-b border-border bg-surface/60 px-4 py-2 sm:hidden">
            <span className="flex items-center gap-1 rounded-full bg-primary/10 px-2.5 py-1 text-[11px] font-medium text-primary">
              <HashIcon className="size-3" aria-hidden="true" />
              general
            </span>

            <span className="flex items-center gap-1 rounded-full border border-border bg-card px-2.5 py-1 text-[11px] text-muted-foreground">
              <LockIcon className="size-3" aria-hidden="true" />
              product-launch
            </span>

            <span className="flex items-center gap-1 rounded-full border border-border bg-card px-2.5 py-1 text-[11px] text-muted-foreground">
              <HashIcon className="size-3" aria-hidden="true" />
              book-club
            </span>
          </div>

          {/* Messages */}
          <div className="flex flex-1 flex-col gap-4 bg-background/40 px-4 py-4 sm:px-5">
            <div className="flex items-center gap-2 text-[10px] font-medium uppercase tracking-[0.14em] text-muted-foreground">
              <span className="h-px flex-1 bg-border" aria-hidden="true" />
              Today
              <span className="h-px flex-1 bg-border" aria-hidden="true" />
            </div>

            {/* Incoming message */}
            <div className="flex items-start gap-2.5">
              <PreviewAvatar initials="MC" tone="mint" />

              <div className="min-w-0 max-w-[88%]">
                <p className="mb-1 flex items-baseline gap-2 text-[11px]">
                  <span className="font-semibold text-foreground">
                    Maya Chen
                  </span>

                  <span className="text-muted-foreground">9:18 AM</span>
                </p>

                <p className="rounded-2xl rounded-tl-md border border-border/70 bg-card px-3.5 py-2 text-[13px] leading-relaxed text-foreground shadow-sm">
                  Good morning, everyone. I have an updated project brief —
                  would love to discuss it before our check-in.
                </p>
              </div>
            </div>

            {/* Outgoing message */}
            <div className="flex flex-row-reverse items-start gap-2.5">
              <PreviewAvatar initials="AL" tone="own" />

              <div className="flex min-w-0 max-w-[88%] flex-col items-end">
                <p className="mb-1 flex items-baseline gap-2 text-[11px]">
                  <span className="text-muted-foreground">9:21 AM</span>

                  <span className="font-semibold text-foreground">You</span>
                </p>

                <p className="rounded-2xl rounded-tr-md bg-primary px-3.5 py-2 text-[13px] leading-relaxed text-primary-foreground">
                  Agreed. Let's go through the launch checklist together.
                </p>
              </div>
            </div>

            {/* Animated incoming message */}
            <div className="relative min-h-[6.25rem] sm:min-h-[5.25rem]">
              <div className="chat-cycle-typing absolute inset-x-0 top-0 flex items-start gap-2.5">
                <PreviewAvatar initials="JB" tone="sand" />

                <span className="mt-0.5 inline-flex items-center gap-2 rounded-2xl rounded-tl-md border border-border/70 bg-card px-3.5 py-2.5 shadow-sm">
                  <span className="flex items-center gap-1" aria-hidden="true">
                    <span className="chat-dot size-1.5 rounded-full bg-muted-foreground" />
                    <span className="chat-dot size-1.5 rounded-full bg-muted-foreground" />
                    <span className="chat-dot size-1.5 rounded-full bg-muted-foreground" />
                  </span>

                  <span className="text-[11px] font-medium text-muted-foreground">
                    Jordan is typing
                  </span>
                </span>
              </div>

              <div className="chat-cycle-message flex items-start gap-2.5">
                <PreviewAvatar initials="JB" tone="sand" />

                <div className="min-w-0 max-w-[88%]">
                  <p className="mb-1 flex items-baseline gap-2 text-[11px]">
                    <span className="font-semibold text-foreground">
                      Jordan Bell
                    </span>

                    <span className="text-muted-foreground">9:22 AM</span>
                  </p>

                  <p className="rounded-2xl rounded-tl-md border border-border/70 bg-card px-3.5 py-2 text-[13px] leading-relaxed text-foreground shadow-sm">
                    Taking a look now. The new milestones are much easier to
                    follow.
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Composer */}
          <div className="border-t border-border bg-card px-4 py-3 sm:px-5">
            <div className="flex items-center gap-2 rounded-xl border border-border bg-background py-1.5 pl-3.5 pr-1.5">
              <span className="flex-1 truncate text-xs text-muted-foreground/80">
                Message #general
              </span>

              <PaperclipIcon
                className="size-3.5 shrink-0 text-muted-foreground"
                aria-hidden="true"
              />

              <span className="flex size-7 shrink-0 items-center justify-center rounded-lg bg-primary text-primary-foreground">
                <SendIcon className="size-3.5" aria-hidden="true" />
              </span>
            </div>
          </div>
        </div>
      </div>
    </figure>
  );
}
