import Link from 'next/link';

import {
  ArrowIcon,
  LockIcon,
  MessagesSquareIcon,
  MonitorIcon,
} from '@/components/icons';

const principles = [
  {
    icon: MessagesSquareIcon,
    title: 'Simple to start',
    description:
      'Create an account, verify your email, and you are in. No setup maze.',
  },
  {
    icon: LockIcon,
    title: 'Organized by room',
    description:
      'Public rooms for everyone, private rooms for a smaller circle.',
  },
  {
    icon: MonitorIcon,
    title: 'Comfortable anywhere',
    description: 'The same calm workspace on a wide desktop and a small phone.',
  },
];

export function AboutSection() {
  return (
    <section
      id="about"
      data-section
      aria-labelledby="about-heading"
      className="relative py-20 sm:py-24 lg:py-28"
    >
      <div className="mx-auto grid w-full max-w-6xl items-center gap-12 px-5 sm:px-8 lg:grid-cols-[1.05fr_0.95fr] lg:gap-16 lg:px-10">
        <div data-reveal>
          <span className="inline-flex items-center gap-2 rounded-full border border-border bg-card/80 px-3.5 py-1.5 text-xs font-medium text-muted-foreground shadow-[0_1px_0_0_var(--card)]">
            About huddle
          </span>

          <h2
            id="about-heading"
            className="mt-4 font-serif text-3xl font-medium leading-[1.1] tracking-tight text-balance text-foreground sm:text-4xl lg:text-[2.75rem]"
          >
            Communication, made simple.
          </h2>

          <p className="mt-5 text-base leading-relaxed text-muted-foreground sm:text-lg">
            huddle is built on a small idea: staying in touch should feel
            simple, organized, and open to everyone. There are no cluttered
            dashboards or endless feeds — just clear rooms, real-time messages,
            and the people you are talking with.
          </p>

          <p className="mt-4 text-base leading-relaxed text-muted-foreground">
            We keep the interface calm and out of the way, so the focus stays on
            what is being said. Whether you are coordinating a project or
            catching up with friends, there is a room for it here.
          </p>

          <Link
            href="#features"
            className="group mt-7 inline-flex items-center gap-2 rounded-full text-sm font-semibold text-primary hover:underline hover:underline-offset-4 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background"
          >
            Explore the features
            <ArrowIcon
              direction="right"
              className="size-4 transition-transform duration-200 group-hover:translate-x-0.5 motion-reduce:transition-none"
            />
          </Link>
        </div>

        <div
          data-reveal
          className="relative overflow-hidden rounded-[2rem] border border-border bg-surface p-6 sm:p-8"
        >
          <div
            aria-hidden="true"
            className="landing-dots pointer-events-none absolute inset-0 opacity-60 [mask-image:linear-gradient(to_bottom_left,black,transparent_70%)]"
          />

          <ul className="relative flex flex-col gap-3">
            {principles.map(({ icon: Icon, title, description }) => (
              <li
                key={title}
                className="flex items-start gap-4 rounded-2xl border border-border/80 bg-card p-4 shadow-[0_18px_40px_-34px_var(--foreground)] sm:p-5"
              >
                <span className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-mint text-mint-foreground">
                  <Icon className="size-5" aria-hidden="true" />
                </span>

                <span>
                  <span className="block font-serif text-lg font-medium tracking-tight text-foreground">
                    {title}
                  </span>

                  <span className="mt-1 block text-sm leading-relaxed text-muted-foreground">
                    {description}
                  </span>
                </span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
