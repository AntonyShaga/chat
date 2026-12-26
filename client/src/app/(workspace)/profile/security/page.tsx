'use client';

import Link from 'next/link';
import { useContext } from 'react';

import { ArrowLeftIcon } from '@/components/icons';
import { ChatProfileContext } from '@/app/chat-profile-provider';
import { TwoFactorAuth } from '@/features/two-factor-auth';

import {
  SecuritySettingItem,
  type SecuritySettingItemProps,
} from './components/security-setting-item';

export default function SecurityPage() {
  const { profile } = useContext(ChatProfileContext);

  if (!profile) {
    return null;
  }

  const { email, phone } = profile;

  const securitySettings: SecuritySettingItemProps[] = [
    {
      title: 'Password',
      description: 'Update your password to keep your account secure.',
      actionLabel: 'Change password',
      href: '/profile/security/password',
    },
    {
      title: 'Email address',
      description: email ?? 'Not added',
      actionLabel: email ? 'Change email' : 'Add email',
      href: '/profile/security/email',
      isEmpty: !email,
    },
    {
      title: 'Phone number',
      description: phone ?? 'Not added',
      actionLabel: phone ? 'Change phone' : 'Add phone',
      href: '/profile/security/phone',
      isEmpty: !phone,
      disabled: true,
    },
  ];

  return (
    <>
      <header className="relative flex min-h-14 shrink-0 items-center justify-center border-b px-14 lg:min-h-16 lg:justify-start lg:gap-3 lg:px-8">
        <Link
          aria-label="Back to profile"
          className="absolute left-14 flex size-9 items-center justify-center rounded-lg text-muted-foreground transition hover:bg-muted hover:text-foreground lg:static"
          href="/profile"
        >
          <ArrowLeftIcon className="size-5" />
        </Link>

        <h1 className="truncate text-base font-semibold sm:text-lg">
          Security settings
        </h1>
      </header>

      <section className="min-h-0 flex-1 overflow-y-auto px-4 py-5 sm:px-6 sm:py-6 lg:px-8 lg:py-8">
        <div className="mx-auto w-full max-w-3xl">
          <div className="text-center sm:text-left">
            <h2 className="text-xl font-semibold sm:text-2xl">
              Keep your account secure
            </h2>

            <p className="mt-1.5 text-sm text-muted-foreground sm:mt-2 sm:text-base">
              Manage your password and account identifiers.
            </p>
          </div>

          <div className="mt-5 space-y-3 sm:mt-6 sm:space-y-4 lg:mt-8">
            {securitySettings.map((setting) => (
              <SecuritySettingItem key={setting.href} {...setting} />
            ))}

            <TwoFactorAuth />
          </div>
        </div>
      </section>
    </>
  );
}
