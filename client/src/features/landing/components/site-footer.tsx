import Link from 'next/link';

import { HuddleLogo } from '@/components/brand';
import { ArrowIcon, GithubIcon } from '@/components/icons';

type SiteFooterProps = {
  hasAuthCookies: boolean;
};

const exploreLinks = [
  { href: '#features', label: 'Features' },
  { href: '#how-it-works', label: 'How it works' },
  { href: '#about', label: 'About' },
];

const linkClassName =
  'landing-link inline-flex items-center gap-1.5 rounded-sm text-sm text-muted-foreground hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background';

export function SiteFooter({ hasAuthCookies }: SiteFooterProps) {
  const accountLinks = [
    {
      href: hasAuthCookies ? '/chat' : '/sign-in',
      label: hasAuthCookies ? 'Open Chat' : 'Sign In',
    },
    {
      href: '/sign-up',
      label: 'Get Started',
    },
  ];

  return (
    <footer className="border-t border-border bg-background">
      <div className="mx-auto w-full max-w-6xl px-5 py-14 sm:px-8 sm:py-16 lg:px-10">
        <div className="flex flex-col gap-10 lg:flex-row lg:justify-between lg:gap-16">
          {/* Brand */}
          <div className="max-w-xs">
            <HuddleLogo href="/" />

            <p className="mt-4 text-sm leading-relaxed text-muted-foreground">
              A calm, modern space for real-time conversations, communities, and
              collaboration.
            </p>
          </div>

          <div className="grid grid-cols-2 gap-8 sm:grid-cols-3 lg:gap-16">
            {/* Explore */}
            <nav aria-labelledby="footer-explore">
              <h2
                id="footer-explore"
                className="text-xs font-semibold uppercase tracking-[0.14em] text-muted-foreground"
              >
                Explore
              </h2>

              <ul className="mt-4 flex flex-col gap-3">
                {exploreLinks.map(({ href, label }) => (
                  <li key={href}>
                    <a href={href} className={linkClassName}>
                      {label}
                    </a>
                  </li>
                ))}
              </ul>
            </nav>

            {/* Account */}
            <nav aria-labelledby="footer-account">
              <h2
                id="footer-account"
                className="text-xs font-semibold uppercase tracking-[0.14em] text-muted-foreground"
              >
                Account
              </h2>

              <ul className="mt-4 flex flex-col gap-3">
                {accountLinks.map(({ href, label }) => (
                  <li key={href}>
                    <Link href={href} className={linkClassName}>
                      {label}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>

            {/* Project */}
            <nav
              aria-labelledby="footer-project"
              className="col-span-2 sm:col-span-1"
            >
              <h2
                id="footer-project"
                className="text-xs font-semibold uppercase tracking-[0.14em] text-muted-foreground"
              >
                Project
              </h2>

              <ul className="mt-4 flex flex-col gap-3">
                <li>
                  <a
                    href="https://github.com/AntonyShaga/chat"
                    target="_blank"
                    rel="noreferrer noopener"
                    className={linkClassName}
                  >
                    <GithubIcon className="size-4" />
                    GitHub
                    <ArrowIcon direction="up-right" className="size-3.5" />
                    <span className="sr-only">(opens in a new tab)</span>
                  </a>
                </li>

                <li>
                  <a
                    href="https://github.com/AntonyShaga"
                    target="_blank"
                    rel="noreferrer noopener"
                    className={linkClassName}
                  >
                    Author · Anton Shaga
                    <ArrowIcon direction="up-right" className="size-3.5" />
                    <span className="sr-only">(opens in a new tab)</span>
                  </a>
                </li>
              </ul>
            </nav>
          </div>
        </div>

        {/* Copyright */}
        <div className="mt-12 flex flex-col gap-3 border-t border-border/80 pt-6 text-xs text-muted-foreground sm:flex-row sm:items-center sm:justify-between">
          <p>© {new Date().getFullYear()} huddle. All rights reserved.</p>

          <p>Made for real conversations.</p>
        </div>
      </div>
    </footer>
  );
}
