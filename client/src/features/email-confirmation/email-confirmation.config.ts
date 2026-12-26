export type EmailConfirmationAction = 'verify-email' | 'confirm-email-change';

export type ConfirmationState = 'verifying' | 'success' | 'invalid' | 'error';

export const EMAIL_CONFIRMATION_CONFIG = {
  'verify-email': {
    verifyingTitle: 'Verifying your email…',
    successTitle: 'Email verified',
    successDescription: 'Opening your workspace…',
    invalidTitle: 'This verification link is invalid or has expired',
  },

  'confirm-email-change': {
    verifyingTitle: 'Confirming your new email…',
    successTitle: 'Email changed successfully',
    successDescription: 'Please sign in with your new email address.',
    invalidTitle: 'This confirmation link is invalid or has expired',
  },
} as const;
