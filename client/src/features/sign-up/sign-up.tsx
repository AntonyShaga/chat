import { TextLink } from '@/components/ui';

import { SignUpForm } from './components/sign-up-form';
import { GoogleAuthButton } from '@/components/auth/google-auth-button';

export function SignUp() {
  return (
    <section className="w-full max-w-md bg-card px-4 py-4 text-card-foreground sm:rounded-2xl sm:border sm:px-6 sm:py-6 sm:shadow-lg md:px-8">
      <header className="text-center">
        <h1 className="text-xl font-semibold sm:text-2xl">
          Create your account
        </h1>

        <p className="mt-1 text-sm text-muted-foreground sm:mt-1.5">
          A calm place for focused conversation.
        </p>
      </header>

      <SignUpForm />

      <GoogleAuthButton mode="sign-up" />

      <p className="mt-3 text-center text-sm text-muted-foreground sm:mt-5">
        Already have an account? <TextLink href="/sign-in">Sign in</TextLink>
      </p>
    </section>
  );
}
