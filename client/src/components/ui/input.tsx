'use client';

import { useId, useState, type ComponentPropsWithRef } from 'react';
import { cn } from '@/lib/utils';

export type InputProps = ComponentPropsWithRef<'input'> & {
    label?: string;
    error?: string;
};

export function Input({
                          label,
                          error,
                          type = 'text',
                          className,
                          id,
                          disabled,
                          ...props
                      }: InputProps) {
    const generatedId = useId();
    const inputId = id ?? generatedId;
    const errorId = `${inputId}-error`;

    const [visible, setVisible] = useState(false);

    const isPassword = type === 'password';

    return (
        <div className="grid gap-2 text-sm font-medium text-foreground">
            {label && (
                <label htmlFor={inputId}>
                    {label}
                </label>
            )}

            <div className="relative flex">
                <input
                    {...props}
                    id={inputId}
                    type={isPassword && visible ? 'text' : type}
                    disabled={disabled}
                    aria-invalid={error ? true : props['aria-invalid']}
                    aria-describedby={
                        [props['aria-describedby'], error && errorId]
                            .filter(Boolean)
                            .join(' ') || undefined
                    }
                    className={cn(
                        'h-11 w-full rounded-xl border bg-background px-3.5',
                        'text-sm font-normal outline-none transition',
                        'placeholder:text-muted-foreground/65',
                        'focus:ring-4',
                        'disabled:cursor-not-allowed disabled:opacity-60',
                        error
                            ? 'border-destructive focus:border-destructive focus:ring-destructive/10'
                            : 'border-border focus:border-primary focus:ring-primary/10',
                        isPassword && 'pr-16',
                        className,
                    )}
                />

                {isPassword && (
                    <button
                        type="button"
                        disabled={disabled}
                        onClick={() => setVisible(previous => !previous)}
                        aria-label={visible ? 'Hide password' : 'Show password'}
                        className={cn(
                            'absolute inset-y-0 right-0 rounded-r-xl px-3',
                            'text-xs font-medium text-muted-foreground',
                            'hover:text-foreground',
                            'focus-visible:outline-none',
                            'focus-visible:ring-2 focus-visible:ring-primary',
                            'disabled:cursor-not-allowed disabled:opacity-60',
                        )}
                    >
                        {visible ? 'Hide' : 'Show'}
                    </button>
                )}
            </div>

            {error && (
                <span
                    id={errorId}
                    className="text-xs font-normal text-destructive"
                >
          {error}
        </span>
            )}
        </div>
    );
}
