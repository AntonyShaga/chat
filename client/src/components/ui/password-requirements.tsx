import { cn } from '@/lib/utils';
import { getPasswordRequirements } from '@/lib/password-validation';

type PasswordRequirementProps = {
  valid: boolean;
  label: string;
};

function PasswordRequirement({ valid, label }: PasswordRequirementProps) {
  return (
    <li
      className={cn(
        'flex items-center gap-1.5',
        valid ? 'text-primary' : 'text-muted-foreground',
      )}
    >
      <span
        aria-hidden="true"
        className="flex size-4 shrink-0 items-center justify-center"
      >
        {valid ? '✓' : '○'}
      </span>

      <span>{label}</span>
    </li>
  );
}

type PasswordRequirementsProps = {
  password: string;
  className?: string;
};

export function PasswordRequirements({
  password,
  className,
}: PasswordRequirementsProps) {
  const requirements = getPasswordRequirements(password);

  return (
    <section className={cn('rounded-xl bg-muted/60 p-3 sm:p-4', className)}>
      <h3 className="text-xs font-medium sm:text-sm">Password must include:</h3>

      <ul className="mt-2 grid gap-x-4 gap-y-1.5 text-xs sm:mt-3 sm:grid-cols-2 sm:gap-y-2 sm:text-sm">
        {requirements.map(({ id, label, valid }) => (
          <PasswordRequirement key={id} label={label} valid={valid} />
        ))}
      </ul>
    </section>
  );
}
