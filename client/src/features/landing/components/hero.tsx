import Link from 'next/link';

import { ArrowIcon, CheckIcon, LockIcon } from '@/components/icons';
import { ChatPreview } from './chat-preview';

const highlights = [
  'Public & private rooms',
  'Two-factor authentication',
  'Desktop & mobile',
];

export function Hero() {
  return (
    <section
      aria-labelledby="hero-heading"
      className="landing-hero-wash relative"
    >
      <div
        aria-hidden="true"
        className="landing-dots pointer-events-none absolute inset-x-0 top-16 h-[440px] opacity-70 [mask-image:radial-gradient(ellipse_at_center,black,transparent_72%)]"
      />

      <div className="relative mx-auto w-full max-w-6xl px-5 pb-20 pt-14 sm:px-8 sm:pt-20 lg:px-10 lg:pb-28 lg:pt-24">
        <div className="mx-auto flex max-w-3xl flex-col items-center text-center">
          <p
            className="landing-enter inline-flex items-center gap-2 rounded-full border border-border bg-card/80 px-3.5 py-1.5 text-xs font-medium text-muted-foreground shadow-[0_1px_0_0_var(--card)]"
            style={{ animationDelay: '40ms' }}
          >
            <span className="flex items-center gap-1" aria-hidden="true">
              <span className="size-1.5 rounded-full bg-accent" />
              <span className="size-1.5 rounded-full bg-accent/60" />
              <span className="size-1.5 rounded-full bg-accent/30" />
            </span>
            Conversations, in real time
          </p>

          <h1
            id="hero-heading"
            className="landing-enter mt-6 font-serif text-[2.75rem] font-medium leading-[1.05] tracking-tight text-balance text-foreground sm:text-6xl lg:text-[4.25rem]"
            style={{ animationDelay: '120ms' }}
          >
            Great conversations{' '}
            <span className="relative isolate inline-block whitespace-nowrap">
              <span
                aria-hidden="true"
                className="absolute inset-x-[-0.14em] bottom-[0.06em] -z-10 h-[0.44em] -rotate-1 rounded-md bg-accent/25"
              />
              start here.
            </span>
          </h1>

          <p
            className="landing-enter mt-6 max-w-xl text-base leading-relaxed text-pretty text-muted-foreground sm:text-lg"
            style={{ animationDelay: '200ms' }}
          >
            huddle is a modern space for real-time conversations, communities,
            and collaboration. Open a room for everyone, keep focused work
            private, and pick up the thread on any screen.
          </p>

          <div
            className="landing-enter mt-9 flex w-full flex-col items-center justify-center gap-3 sm:w-auto sm:flex-row"
            style={{ animationDelay: '280ms' }}
          >
            <Link
              href="/sign-up"
              className="inline-flex h-12 w-full items-center justify-center gap-2 rounded-full bg-primary px-6 text-sm font-semibold text-primary-foreground shadow-[0_18px_34px_-18px_var(--primary)] transition duration-200 hover:opacity-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background motion-safe:hover:-translate-y-0.5 sm:w-auto"
            >
              Get Started
              <ArrowIcon className="size-4" aria-hidden="true" />
            </Link>

            <Link
              href="/sign-in"
              className="inline-flex h-12 w-full items-center justify-center gap-2 rounded-full border border-border bg-card/80 px-6 text-sm font-semibold text-foreground backdrop-blur transition duration-200 hover:border-primary/30 hover:bg-card focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background motion-safe:hover:-translate-y-0.5 sm:w-auto"
            >
              Sign In
            </Link>
          </div>

          <ul
            className="landing-enter mt-8 flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-sm text-muted-foreground"
            style={{ animationDelay: '360ms' }}
          >
            {highlights.map((item) => (
              <li key={item} className="flex items-center gap-1.5">
                <CheckIcon className="size-4 text-accent" aria-hidden="true" />

                {item}
              </li>
            ))}
          </ul>
        </div>

        <div
          className="landing-enter relative mx-auto mt-14 w-full max-w-5xl sm:mt-20"
          style={{ animationDelay: '440ms' }}
        >
          <div
            aria-hidden="true"
            className="absolute -inset-x-3 bottom-5 top-8 -rotate-[1.4deg] rounded-[2rem] bg-mint/75 sm:-inset-x-8"
          />

          <div
            aria-hidden="true"
            className="absolute -inset-x-1.5 bottom-2 top-14 rotate-[1deg] rounded-[2rem] border border-border bg-sand/70 sm:-inset-x-5"
          />

          <ChatPreview />

          {/* Floating room chip */}
          <div
            aria-hidden="true"
            className="landing-float absolute -right-5 -top-6 z-20 hidden items-center gap-2.5 rounded-2xl border border-border bg-card/95 px-3.5 py-2.5 shadow-[0_24px_48px_-28px_var(--foreground)] backdrop-blur lg:flex"
          >
            <span className="flex size-9 items-center justify-center rounded-xl bg-mint text-mint-foreground">
              <LockIcon className="size-4" aria-hidden="true" />
            </span>

            <span>
              <span className="block text-xs font-semibold text-foreground">
                product-launch
              </span>

              <span className="block text-[11px] text-muted-foreground">
                Private room · 13 members
              </span>
            </span>
          </div>

          {/* Floating presence chip */}
          <div
            aria-hidden="true"
            className="landing-float-alt absolute -bottom-7 -left-5 z-20 hidden items-center gap-3 rounded-full border border-border bg-card/95 py-2 pl-2.5 pr-4 shadow-[0_24px_48px_-26px_var(--foreground)] backdrop-blur lg:flex"
          >
            <span className="flex -space-x-2">
              <span className="flex size-7 items-center justify-center rounded-full bg-mint text-[10px] font-semibold text-mint-foreground ring-2 ring-card">
                MC
              </span>

              <span className="flex size-7 items-center justify-center rounded-full bg-sand text-[10px] font-semibold text-sand-foreground ring-2 ring-card">
                JB
              </span>

              <span className="flex size-7 items-center justify-center rounded-full bg-primary/15 text-[10px] font-semibold text-primary ring-2 ring-card">
                AL
              </span>
            </span>

            <span className="flex items-center gap-2 text-xs font-medium text-foreground">
              Maya is typing
              <span className="flex items-center gap-0.5">
                <span className="chat-dot size-1.5 rounded-full bg-accent" />
                <span className="chat-dot size-1.5 rounded-full bg-accent" />
                <span className="chat-dot size-1.5 rounded-full bg-accent" />
              </span>
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
