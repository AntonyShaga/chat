export const PASSWORD_REQUIREMENTS = [
  {
    id: 'minimumLength',
    label: '8+ characters',
    validate: (password: string) => password.length >= 8,
  },
  {
    id: 'number',
    label: 'One number',
    validate: (password: string) => /\d/.test(password),
  },
  {
    id: 'uppercase',
    label: 'One uppercase',
    validate: (password: string) => /[A-Z]/.test(password),
  },
  {
    id: 'symbol',
    label: 'One symbol',
    validate: (password: string) => /[^A-Za-z0-9]/.test(password),
  },
] as const;

export function getPasswordRequirements(password: string) {
  return PASSWORD_REQUIREMENTS.map(({ id, label, validate }) => ({
    id,
    label,
    valid: validate(password),
  }));
}

export function isPasswordValid(password: string): boolean {
  return PASSWORD_REQUIREMENTS.every(({ validate }) => validate(password));
}
