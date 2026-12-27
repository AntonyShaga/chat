import type { ReactNode } from 'react';

import {
  HashIcon,
  LockIcon,
  PaperclipIcon,
  PlusIcon,
  SendIcon,
  ShieldCheckIcon,
  UserPlusIcon,
} from '@/components/icons';

import { cn } from '@/lib/utils';

const avatarTones = {
  mint: 'bg-mint text-mint-foreground',
  sand: 'bg-sand text-sand-foreground',
  own: 'bg-primary/15 text-primary',
};

type MiniAvatarProps = {
  initials: string;
  tone: keyof typeof avatarTones;
};

type CardTextProps = {
  children: ReactNode;
  className?: string;
};

function MiniAvatar({ initials, tone }: MiniAvatarProps) {
  return (
    <span
      className={cn(
        'flex size-7 shrink-0 items-center justify-center rounded-full text-[10px] font-semibold',
        avatarTones[tone],
      )}
    >
      {initials}
    </span>
  );
}

function CardTitle({ children, className }: CardTextProps) {
  return (
    <h3
      className={cn(
        'font-serif text-xl font-medium tracking-tight text-balance sm:text-[1.375rem]',
        className,
      )}
    >
      {children}
    </h3>
  );
}

function CardCopy({ children, className }: CardTextProps) {
  return (
    <p
      className={cn(
        'mt-2 text-sm leading-relaxed text-pretty sm:text-[15px]',
        className,
      )}
    >
      {children}
    </p>
  );
}

export function FeaturesBento() {
  return (
    <section
      id="features"
      data-section
      aria-labelledby="features-heading"
      className="relative py-20 sm:py-24 lg:py-28"
    >
      <div className="mx-auto w-full max-w-6xl px-5 sm:px-8 lg:px-10">
        <div
          data-reveal
          className="flex flex-col gap-5 md:flex-row md:items-end md:justify-between"
        >
          <div className="max-w-2xl">
            <span className="inline-flex items-center gap-2 rounded-full border border-border bg-card/80 px-3.5 py-1.5 text-xs font-medium text-muted-foreground shadow-[0_1px_0_0_var(--card)]">
              Features
            </span>

            <h2
              id="features-heading"
              className="mt-4 font-serif text-3xl font-medium leading-[1.1] tracking-tight text-balance text-foreground sm:text-4xl lg:text-[2.75rem]"
            >
              Everything a good conversation needs.
            </h2>
          </div>

          <p className="max-w-md text-base leading-relaxed text-muted-foreground sm:text-lg md:pb-1.5">
            From the first message to a full room, huddle keeps the essentials
            close and the clutter out of the way.
          </p>
        </div>

        <div className="mt-12 grid gap-4 sm:gap-5 md:grid-cols-2 lg:grid-cols-6">
          {/* Real-time messaging */}
          <article
            data-reveal
            className="landing-card group relative flex flex-col overflow-hidden rounded-[1.75rem] border border-border bg-card p-6 sm:p-8 md:col-span-2 lg:col-span-4 lg:row-span-2"
          >
            <div aria-hidden="true" className="flex flex-1 items-center">
              <div className="w-full rounded-2xl border border-border bg-background p-4 shadow-[0_24px_60px_-42px_var(--foreground)] sm:p-5">
                <div className="flex items-center justify-between border-b border-border/80 pb-3">
                  <div className="flex items-center gap-2">
                    <span className="flex size-7 items-center justify-center rounded-lg bg-primary/10 text-primary">
                      <HashIcon className="size-3.5" />
                    </span>

                    <span className="text-sm font-semibold text-foreground">
                      general
                    </span>

                    <span className="hidden text-xs text-muted-foreground sm:inline">
                      A place for everyone to share updates.
                    </span>
                  </div>

                  <span className="flex items-center gap-1.5 rounded-full bg-accent/10 px-2.5 py-1 text-[11px] font-medium text-accent">
                    <span className="size-1.5 rounded-full bg-accent" />
                    Connected
                  </span>
                </div>

                <div className="flex flex-col gap-3.5 pt-4">
                  <div className="flex items-start gap-2.5">
                    <MiniAvatar initials="MC" tone="mint" />

                    <p className="max-w-[86%] rounded-2xl rounded-tl-md border border-border/70 bg-card px-3.5 py-2 text-[13px] leading-relaxed text-foreground">
                      The updated project brief is ready. Would love to discuss
                      it before our check-in.
                    </p>
                  </div>

                  <div className="flex flex-row-reverse items-start gap-2.5">
                    <MiniAvatar initials="AL" tone="own" />

                    <p className="max-w-[86%] rounded-2xl rounded-tr-md bg-primary px-3.5 py-2 text-[13px] leading-relaxed text-primary-foreground">
                      Reviewing now — the new milestones read much clearer.
                    </p>
                  </div>

                  <div className="flex items-center gap-2.5">
                    <MiniAvatar initials="JB" tone="sand" />

                    <span className="inline-flex items-center gap-2 rounded-2xl rounded-tl-md border border-border/70 bg-card px-3.5 py-2">
                      <span className="flex items-center gap-1">
                        <span className="chat-dot size-1.5 rounded-full bg-muted-foreground" />
                        <span className="chat-dot size-1.5 rounded-full bg-muted-foreground" />
                        <span className="chat-dot size-1.5 rounded-full bg-muted-foreground" />
                      </span>

                      <span className="text-[11px] font-medium text-muted-foreground">
                        Jordan is typing
                      </span>
                    </span>
                  </div>
                </div>

                <div className="mt-3 flex items-center gap-2 rounded-xl border border-border bg-card py-1.5 pl-3.5 pr-1.5">
                  <span className="flex-1 truncate text-xs text-muted-foreground/80">
                    Message #general
                  </span>

                  <PaperclipIcon className="size-3.5 text-muted-foreground" />

                  <span className="flex size-7 items-center justify-center rounded-lg bg-primary text-primary-foreground">
                    <SendIcon className="size-3.5" />
                  </span>
                </div>
              </div>
            </div>

            <div className="mt-7 max-w-xl">
              <CardTitle>Real-time messaging</CardTitle>

              <CardCopy className="text-muted-foreground">
                Messages arrive the moment they are sent. Typing indicators, a
                calm composer, and instant updates keep everyone in the same
                conversation.
              </CardCopy>
            </div>
          </article>

          {/* Public & private rooms */}
          <article
            data-reveal
            className="landing-card relative flex flex-col rounded-[1.75rem] border border-border bg-mint p-6 sm:p-7 lg:col-span-2"
          >
            <div aria-hidden="true" className="flex flex-col gap-2">
              <div className="flex items-center gap-2.5 rounded-xl border border-border bg-card px-3 py-2.5 shadow-sm">
                <HashIcon className="size-4 text-primary" />

                <span className="text-sm font-medium text-foreground">
                  general
                </span>

                <span className="ml-auto text-xs text-muted-foreground">
                  24 members
                </span>
              </div>

              <div className="flex items-center gap-2.5 rounded-xl border border-border bg-card px-3 py-2.5 shadow-sm">
                <HashIcon className="size-4 text-primary" />

                <span className="text-sm font-medium text-foreground">
                  design-critique
                </span>

                <span className="ml-auto text-xs text-muted-foreground">
                  8 members
                </span>
              </div>

              <div className="flex items-center gap-2.5 rounded-xl border border-primary/15 bg-card px-3 py-2.5 shadow-sm">
                <LockIcon className="size-4 text-accent" />

                <span className="text-sm font-medium text-foreground">
                  product-launch
                </span>

                <span className="ml-auto rounded-full bg-mint px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wide text-mint-foreground">
                  Private
                </span>
              </div>
            </div>

            <div className="mt-6">
              <CardTitle>Public &amp; private rooms</CardTitle>

              <CardCopy className="text-mint-foreground/90">
                Open rooms for everyone, or invitation-only rooms marked with a
                lock so it is clear who is welcome.
              </CardCopy>
            </div>
          </article>

          {/* Connecting with people */}
          <article
            data-reveal
            className="landing-card relative flex flex-col rounded-[1.75rem] border border-border bg-card p-6 sm:p-7 lg:col-span-2"
          >
            <div
              aria-hidden="true"
              className="flex flex-1 flex-col justify-center"
            >
              <div className="flex items-center">
                {[
                  { initials: 'MC', tone: 'mint' as const },
                  { initials: 'JB', tone: 'sand' as const },
                  { initials: 'AL', tone: 'own' as const },
                  { initials: 'PR', tone: 'mint' as const },
                ].map(({ initials, tone }) => (
                  <span
                    key={initials}
                    className={cn(
                      'relative -ml-2.5 flex size-11 items-center justify-center rounded-full text-xs font-semibold ring-4 ring-card first:ml-0',
                      avatarTones[tone],
                    )}
                  >
                    {initials}
                  </span>
                ))}

                <span className="-ml-2.5 flex size-11 items-center justify-center rounded-full border border-dashed border-border bg-background text-xs font-medium text-muted-foreground ring-4 ring-card">
                  +9
                </span>
              </div>

              <p className="mt-4 flex items-center gap-2 text-xs font-medium text-muted-foreground">
                <span className="flex items-center gap-1">
                  <span className="chat-dot size-1.5 rounded-full bg-accent" />
                  <span className="chat-dot size-1.5 rounded-full bg-accent" />
                  <span className="chat-dot size-1.5 rounded-full bg-accent" />
                </span>
                People around right now
              </p>
            </div>

            <div className="mt-6">
              <CardTitle>Connecting with people</CardTitle>

              <CardCopy className="text-muted-foreground">
                See who is around, start a conversation, and keep your people
                one click away.
              </CardCopy>
            </div>
          </article>

          {/* Room management & invitations */}
          <article
            data-reveal
            className="landing-card relative flex flex-col rounded-[1.75rem] border border-border bg-sand p-6 sm:p-7 lg:col-span-2"
          >
            <div
              aria-hidden="true"
              className="rounded-2xl border border-border bg-card p-3.5 shadow-sm"
            >
              <div className="flex items-center justify-between gap-2">
                <span className="truncate text-xs font-semibold text-foreground">
                  Invite to #product-launch
                </span>

                <span className="flex shrink-0 items-center gap-1 rounded-full bg-mint px-2 py-0.5 text-[10px] font-semibold text-mint-foreground">
                  <LockIcon className="size-2.5" />
                  Private
                </span>
              </div>

              <div className="mt-3 flex items-center gap-2 rounded-lg border border-dashed border-border bg-background px-2.5 py-2 text-[11px] text-muted-foreground">
                <UserPlusIcon className="size-3.5 shrink-0" />
                Invite people
              </div>

              <div className="mt-2.5 flex flex-wrap items-center gap-1.5">
                <span className="flex items-center gap-1.5 rounded-full border border-border bg-card py-1 pl-1 pr-2.5 text-[11px] text-foreground">
                  <MiniAvatar initials="MC" tone="mint" />
                  Maya
                </span>

                <span className="flex items-center gap-1.5 rounded-full border border-border bg-card py-1 pl-1 pr-2.5 text-[11px] text-foreground">
                  <MiniAvatar initials="JB" tone="sand" />
                  Jordan
                </span>

                <span className="flex size-6 items-center justify-center rounded-full border border-dashed border-border text-muted-foreground">
                  <PlusIcon className="size-3" />
                </span>
              </div>
            </div>

            <div className="mt-6">
              <CardTitle>Room management &amp; invitations</CardTitle>

              <CardCopy className="text-sand-foreground/90">
                Rename a room, refresh its description, and invite the right
                people. Members and access stay easy to manage.
              </CardCopy>
            </div>
          </article>

          {/* Security & 2FA */}
          <article
            data-reveal
            className="landing-card relative flex flex-col overflow-hidden rounded-[1.75rem] border border-primary/40 bg-primary p-6 text-primary-foreground sm:p-7 lg:col-span-2"
          >
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 bg-linear-to-br from-transparent via-transparent to-primary-deep"
            />

            <div aria-hidden="true" className="relative">
              <div className="flex items-center gap-2">
                {['4', '8', '2'].map((digit) => (
                  <span
                    key={digit}
                    className="flex size-9 items-center justify-center rounded-lg border border-primary-foreground/25 bg-primary-foreground/10 text-sm font-semibold text-primary-foreground"
                  >
                    {digit}
                  </span>
                ))}

                {[0, 1, 2].map((index) => (
                  <span
                    key={index}
                    className={cn(
                      'flex size-9 items-center justify-center rounded-lg border text-sm font-semibold text-primary-foreground',
                      index === 0
                        ? 'border-primary-foreground/50 bg-primary-foreground/15'
                        : 'border-primary-foreground/15 bg-primary-foreground/5',
                    )}
                  >
                    {index === 0 && (
                      <span className="h-4 w-0.5 rounded-full bg-accent motion-safe:animate-pulse" />
                    )}
                  </span>
                ))}
              </div>

              <p className="mt-3 flex items-center gap-2 text-xs font-medium text-primary-foreground/80">
                <ShieldCheckIcon className="size-4 text-accent" />
                Authenticator code · Two-factor on
              </p>
            </div>

            <div className="relative mt-6">
              <CardTitle>
                Account security &amp; two-factor authentication
              </CardTitle>

              <CardCopy className="text-primary-foreground/85">
                Protect your account with email verification and a six-digit
                code from your authenticator app.
              </CardCopy>
            </div>
          </article>

          {/* Responsive desktop & mobile */}
          <article
            data-reveal
            className="landing-card relative flex flex-col rounded-[1.75rem] border border-border bg-card p-6 sm:p-7 md:col-span-2 lg:col-span-2"
          >
            <div aria-hidden="true" className="relative h-32 sm:h-36">
              {/* Desktop */}
              <div className="absolute left-0 top-0 w-[82%] overflow-hidden rounded-xl border border-border bg-background shadow-sm">
                <div className="flex items-center gap-1.5 border-b border-border bg-surface px-2.5 py-2">
                  <span className="size-1.5 rounded-full bg-border" />
                  <span className="size-1.5 rounded-full bg-border" />
                  <span className="size-1.5 rounded-full bg-border" />
                  <span className="ml-2 h-1.5 w-16 rounded-full bg-border" />
                </div>

                <div className="flex">
                  <div className="hidden w-16 shrink-0 flex-col gap-1.5 border-r border-border bg-sidebar p-2 sm:flex">
                    <span className="h-1.5 w-full rounded-full bg-primary/30" />
                    <span className="h-1.5 w-4/5 rounded-full bg-border" />
                    <span className="h-1.5 w-3/5 rounded-full bg-border" />
                  </div>

                  <div className="flex flex-1 flex-col gap-1.5 p-2">
                    <span className="h-1.5 w-14 rounded-full bg-border" />
                    <span className="ml-auto h-4 w-20 rounded-lg rounded-tr-sm bg-primary/80" />
                    <span className="h-4 w-24 rounded-lg rounded-tl-sm bg-card shadow-[inset_0_0_0_1px_var(--border)]" />
                    <span className="ml-auto h-4 w-16 rounded-lg rounded-tr-sm bg-primary/80" />
                  </div>
                </div>
              </div>

              {/* Phone */}
              <div className="absolute bottom-0 right-0 w-[4.6rem] overflow-hidden rounded-[1.15rem] border-2 border-foreground/80 bg-card shadow-[0_16px_30px_-18px_var(--foreground)]">
                <div className="flex flex-col items-center gap-1.5 p-2">
                  <span className="h-1 w-6 rounded-full bg-foreground/60" />
                  <span className="mt-1 h-1.5 w-10 self-start rounded-full bg-border" />
                  <span className="h-4 w-full rounded-lg rounded-tl-sm bg-muted" />
                  <span className="ml-auto h-4 w-4/5 rounded-lg rounded-tr-sm bg-primary/80" />
                  <span className="h-4 w-full rounded-lg rounded-tl-sm bg-muted" />
                  <span className="mt-1 h-3 w-full rounded-md border border-border" />
                </div>
              </div>
            </div>

            <div className="mt-6">
              <CardTitle>Responsive desktop &amp; mobile</CardTitle>

              <CardCopy className="text-muted-foreground">
                The full workspace fits a wide desktop and a phone in your
                pocket — rooms, messages, and composer included.
              </CardCopy>
            </div>
          </article>
        </div>
      </div>
    </section>
  );
}
