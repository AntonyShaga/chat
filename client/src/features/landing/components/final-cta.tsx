import Link from 'next/link';

import { ArrowIcon } from '@/components/icons';

type FinalCtaProps = {
  hasAuthCookies: boolean;
};

export function FinalCta({ hasAuthCookies }: FinalCtaProps) {
  const authHref = hasAuthCookies ? '/chat' : '/sign-in';
  const authLabel = hasAuthCookies ? 'Open Chat' : 'Sign In';

  return (
    <section
      aria-labelledby="cta-heading"
      className="pb-20 pt-4 sm:pb-24 lg:pb-28"
    >
      <div className="mx-auto w-full max-w-6xl px-5 sm:px-8 lg:px-10">
        <div
          data-reveal
          className="relative isolate overflow-hidden rounded-[2.25rem] bg-primary px-6 py-16 text-center text-primary-foreground sm:px-10 sm:py-20 lg:py-24"
        >
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 -z-10 bg-linear-to-br from-transparent via-transparent to-primary-deep"
          />

          {/* Decorative incoming message */}
          <div
            aria-hidden="true"
            className="landing-float pointer-events-none absolute -left-6 top-10 hidden w-48 rotate-[-9deg] sm:block lg:left-6"
          >
            <div className="rounded-[1.75rem] rounded-bl-lg bg-primary-foreground/10 p-4 ring-1 ring-primary-foreground/15">
              <div className="flex items-center gap-2">
                <span className="flex size-6 items-center justify-center rounded-full bg-accent text-[9px] font-semibold text-accent-foreground">
                  MC
                </span>

                <span className="h-1.5 w-16 rounded-full bg-primary-foreground/30" />
              </div>

              <div className="mt-3 flex flex-col gap-1.5">
                <span className="h-1.5 w-full rounded-full bg-primary-foreground/20" />

                <span className="h-1.5 w-2/3 rounded-full bg-primary-foreground/20" />
              </div>
            </div>
          </div>

          {/* Decorative outgoing message */}
          <div
            aria-hidden="true"
            className="landing-float-alt pointer-events-none absolute -right-6 bottom-10 hidden w-52 rotate-[8deg] sm:block lg:right-4"
          >
            <div className="rounded-[1.75rem] rounded-br-lg bg-primary-foreground/10 p-4 ring-1 ring-primary-foreground/15">
              <div className="flex items-center justify-end gap-2">
                <span className="h-1.5 w-14 rounded-full bg-primary-foreground/30" />

                <span className="flex size-6 items-center justify-center rounded-full bg-primary-foreground/25 text-[9px] font-semibold">
                  AL
                </span>
              </div>

              <div className="mt-3 flex justify-end">
                <span className="h-1.5 w-24 rounded-full bg-accent/80" />
              </div>
            </div>
          </div>

          {/* Main content */}
          <div className="relative z-10 mx-auto max-w-2xl">
            <h2
              id="cta-heading"
              className="font-serif text-4xl font-medium leading-[1.05] tracking-tight text-balance sm:text-5xl lg:text-6xl"
            >
              Ready to start a conversation?
            </h2>

            <p className="mx-auto mt-5 max-w-lg text-base leading-relaxed text-pretty text-primary-foreground/85 sm:text-lg">
              Create your account in a minute, verify your email, and say hello
              to your first room.
            </p>

            <div className="mt-9 flex flex-col items-center justify-center gap-3 sm:flex-row">
              <Link
                href="/sign-up"
                className="inline-flex h-12 w-full items-center justify-center gap-2 rounded-full bg-card px-6 text-sm font-semibold text-foreground shadow-[0_18px_34px_-20px_var(--primary-deep)] transition duration-200 hover:opacity-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background motion-safe:hover:-translate-y-0.5 sm:w-auto"
              >
                Get Started
                <ArrowIcon direction="right" className="size-4" />
              </Link>

              <Link
                href={authHref}
                className="inline-flex h-12 w-full items-center justify-center rounded-full border border-primary-foreground/25 px-6 text-sm font-semibold text-primary-foreground transition duration-200 hover:bg-primary-foreground/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background motion-safe:hover:-translate-y-0.5 sm:w-auto"
              >
                {authLabel}
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
