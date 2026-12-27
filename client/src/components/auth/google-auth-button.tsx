'use client';

import {
  GoogleLogin,
  GoogleOAuthProvider,
  type CredentialResponse,
} from '@react-oauth/google';
import { useRouter } from 'next/navigation';
import { type FormEvent, useState } from 'react';

import { Button, Input } from '@/components/ui';
import { googleAuth } from '@/lib/auth-api';

const TFA_REQUIRED_MESSAGE = 'Two-factor authentication code is required';

export function GoogleAuthButton() {
  const router = useRouter();

  const [token, setToken] = useState<string | null>(null);
  const [tfaCode, setTfaCode] = useState('');
  const [requiresTfa, setRequiresTfa] = useState(false);
  const [isPending, setIsPending] = useState(false);
  const [error, setError] = useState('');

  const clientId = process.env.NEXT_PUBLIC_GOOGLE_CLIENT_ID;

  async function authenticate(googleToken: string, code?: string) {
    setIsPending(true);
    setError('');

    try {
      await googleAuth({
        token: googleToken,
        tfaCode: code,
      });

      router.replace('/chat');
    } catch (error) {
      const message =
        error instanceof Error ? error.message : 'Google authentication failed';

      if (message === TFA_REQUIRED_MESSAGE) {
        setRequiresTfa(true);
        setTfaCode('');
      } else {
        setError(message);
      }
    } finally {
      setIsPending(false);
    }
  }

  async function handleGoogleSuccess(response: CredentialResponse) {
    if (!response.credential) {
      setError('Google credential is missing');
      return;
    }

    setToken(response.credential);

    await authenticate(response.credential);
  }

  function handleTfaSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    if (!token || tfaCode.length !== 6 || isPending) {
      return;
    }

    void authenticate(token, tfaCode);
  }

  function handleCancel() {
    setToken(null);
    setTfaCode('');
    setRequiresTfa(false);
    setError('');
  }

  if (!clientId) {
    return null;
  }

  return (
    <div className="w-full space-y-4 pt-2">
      <div className="flex items-center gap-3">
        <div className="h-px flex-1 bg-border" />

        <span className="text-sm text-muted-foreground">or</span>

        <div className="h-px flex-1 bg-border" />
      </div>

      {requiresTfa ? (
        <form className="space-y-4" onSubmit={handleTfaSubmit}>
          <Input
            label="Authentication code"
            value={tfaCode}
            inputMode="numeric"
            autoComplete="one-time-code"
            maxLength={6}
            disabled={isPending}
            onChange={(event) => {
              setTfaCode(event.target.value.replace(/\D/g, '').slice(0, 6));

              setError('');
            }}
          />

          <Button
            type="submit"
            size="lg"
            className="w-full"
            disabled={tfaCode.length !== 6 || isPending}
          >
            {isPending ? 'Verifying...' : 'Verify'}
          </Button>

          <Button
            type="button"
            variant="outline"
            className="w-full"
            disabled={isPending}
            onClick={handleCancel}
          >
            Cancel
          </Button>
        </form>
      ) : (
        <div className="flex items-center justify-center">
          {isPending ? (
            <p className="text-sm text-muted-foreground">Authenticating...</p>
          ) : (
            <GoogleOAuthProvider clientId={clientId}>
              <GoogleLogin
                onSuccess={handleGoogleSuccess}
                onError={() => {
                  setError('Google authentication failed');
                }}
                type="icon"
                theme="outline"
                size="large"
                shape="square"
              />
            </GoogleOAuthProvider>
          )}
        </div>
      )}

      {error && (
        <p role="alert" className="text-sm text-destructive">
          {error}
        </p>
      )}
    </div>
  );
}
