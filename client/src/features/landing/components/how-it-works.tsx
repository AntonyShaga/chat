import { CheckIcon, HashIcon, LockIcon, PlusIcon } from '@/components/icons';

import { cn } from '@/lib/utils';

const steps = [
  {
    number: '1',
    label: 'Step one',
    title: 'Create your account',
    description:
      'Sign up with your name, email, and a password. Verify your email address and your workspace is ready.',
    panelClassName: 'bg-mint',
    illustration: (
      <div className="relative w-48 rounded-2xl border border-border bg-card p-4 shadow-[0_20px_40px_-32px_var(--foreground)]">
        <div className="flex items-center gap-2.5">
          <span className="flex size-9 items-center justify-center rounded-full bg-primary/15 text-xs font-semibold text-primary">
            AM
          </span>

          <span className="flex flex-1 flex-col gap-1.5">
            <span className="h-2 w-20 rounded-full bg-foreground/20" />
            <span className="h-1.5 w-24 rounded-full bg-border" />
          </span>
        </div>

        <div className="mt-4 flex flex-col gap-1.5">
          <span className="h-1.5 w-full rounded-full bg-border" />
          <span className="h-1.5 w-2/3 rounded-full bg-border" />
        </div>

        <span className="absolute -right-3 -top-3 flex size-8 items-center justify-center rounded-full border-2 border-card bg-accent text-accent-foreground shadow-sm">
          <CheckIcon className="size-4" />
        </span>
      </div>
    ),
  },
  {
    number: '2',
    label: 'Step two',
    title: 'Join or create a room',
    description:
      'Step into an existing room or start your own. Choose public for everyone, or private for invited members only.',
    panelClassName: 'bg-card',
    illustration: (
      <div className="flex w-48 flex-col gap-2">
        <div className="flex items-center gap-2 rounded-xl border border-border bg-background px-3 py-2 shadow-sm">
          <HashIcon className="size-3.5 text-primary" />

          <span className="text-xs font-medium text-foreground">general</span>

          <span className="ml-auto text-[10px] text-muted-foreground">24</span>
        </div>

        <div className="flex items-center gap-2 rounded-xl bg-primary px-3 py-2 text-primary-foreground shadow-sm">
          <HashIcon className="size-3.5" />

          <span className="text-xs font-medium">product-launch</span>

          <LockIcon className="ml-auto size-3" />
        </div>

        <div className="flex items-center gap-2 rounded-xl border border-dashed border-primary/30 bg-background/70 px-3 py-2 text-xs font-medium text-primary">
          <PlusIcon className="size-3.5" />
          Create a room
        </div>
      </div>
    ),
  },
  {
    number: '3',
    label: 'Step three',
    title: 'Start chatting',
    description:
      'Send messages in real time, see who is typing, and pick the conversation back up on any device.',
    panelClassName: 'bg-sand',
    illustration: (
      <div className="flex w-48 flex-col gap-2">
        <span className="max-w-[86%] self-start rounded-2xl rounded-tl-md border border-border bg-card px-3 py-2 text-[11px] leading-relaxed text-foreground shadow-sm">
          Hello, everyone!
        </span>

        <span className="max-w-[86%] self-end rounded-2xl rounded-tr-md bg-primary px-3 py-2 text-[11px] leading-relaxed text-primary-foreground">
          Glad to be here.
        </span>

        <span className="inline-flex items-center gap-1.5 self-start rounded-2xl rounded-tl-md border border-border bg-card px-3 py-2.5 shadow-sm">
          <span className="chat-dot size-1.5 rounded-full bg-muted-foreground" />
          <span className="chat-dot size-1.5 rounded-full bg-muted-foreground" />
          <span className="chat-dot size-1.5 rounded-full bg-muted-foreground" />
        </span>
      </div>
    ),
  },
];

export function HowItWorks() {
  return (
    <section
      id="how-it-works"
      data-section
      aria-labelledby="how-it-works-heading"
      className="border-y border-border/70 bg-surface/70 py-20 sm:py-24 lg:py-28"
    >
      <div className="mx-auto w-full max-w-6xl px-5 sm:px-8 lg:px-10">
        <div data-reveal className="mx-auto max-w-2xl text-center">
          <span className="inline-flex items-center gap-2 rounded-full border border-border bg-card/80 px-3.5 py-1.5 text-xs font-medium text-muted-foreground shadow-[0_1px_0_0_var(--card)]">
            How it works
          </span>

          <h2
            id="how-it-works-heading"
            className="mt-4 font-serif text-3xl font-medium leading-[1.1] tracking-tight text-balance text-foreground sm:text-4xl lg:text-[2.75rem]"
          >
            From first hello to a full room.
          </h2>

          <p className="mt-4 text-base leading-relaxed text-muted-foreground sm:text-lg">
            Three short steps between you and your first conversation.
          </p>
        </div>

        <ol className="relative mt-14 grid gap-10 sm:gap-12 lg:grid-cols-3 lg:gap-8">
          {steps.map((step, index) => (
            <li
              key={step.number}
              data-reveal
              className="relative flex flex-col items-start"
            >
              <div className="flex w-full items-center gap-3">
                <span className="flex size-10 shrink-0 items-center justify-center rounded-full border border-border bg-card font-serif text-lg font-semibold text-primary shadow-sm">
                  {step.number}
                </span>

                <span className="shrink-0 text-xs font-semibold uppercase tracking-[0.16em] text-muted-foreground">
                  {step.label}
                </span>

                {index < steps.length - 1 && (
                  <span
                    aria-hidden="true"
                    className="ml-1 hidden h-0 flex-1 border-t-2 border-dashed border-border lg:-mr-8 lg:block"
                  />
                )}
              </div>

              <div
                aria-hidden="true"
                className={cn(
                  'mt-6 flex h-48 w-full items-center justify-center rounded-[1.5rem] border border-border p-5',
                  step.panelClassName,
                )}
              >
                {step.illustration}
              </div>

              <h3 className="mt-6 font-serif text-2xl font-medium tracking-tight text-foreground">
                {step.title}
              </h3>

              <p className="mt-2 max-w-sm text-[15px] leading-relaxed text-muted-foreground">
                {step.description}
              </p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
