import { TextLink } from '@/components/ui';
import { SignInForm } from './components/sign-in-form';
import { GoogleAuthButton } from '@/components/auth/google-auth-button';

export function SignIn() {
  return (
    <section className="w-full max-w-md bg-card px-4 py-5 text-card-foreground sm:rounded-2xl sm:border sm:px-6 sm:py-6 sm:shadow-lg md:px-8 md:py-8">
      <div className="text-center">
        <h1 className="text-xl font-semibold sm:text-2xl">Welcome back</h1>

        <p className="mt-1 text-sm text-muted-foreground sm:mt-2 sm:text-base">
          Sign in to continue to your workspace.
        </p>
      </div>

      <SignInForm />

      <GoogleAuthButton mode="sign-in" />

      <p className="mt-4 text-center text-sm text-muted-foreground sm:mt-6">
        New to node chat? <TextLink href="/sign-up">Create an account</TextLink>
      </p>
    </section>
  );
}
