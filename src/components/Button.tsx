import React from 'react';
import { Link } from 'react-router-dom';

type ButtonVariant = 'primary' | 'secondary' | 'accent' | 'cream' | 'outline-light';
type ButtonSize = 'sm' | 'md' | 'lg';

interface BaseProps {
  variant?: ButtonVariant;
  size?: ButtonSize;
  className?: string;
  children: React.ReactNode;
}

const variantClasses: Record<ButtonVariant, string> = {
  primary:
    'bg-primary text-on-primary hover:bg-on-primary-container focus-visible:outline-primary',
  secondary:
    'bg-surface-container-lowest text-on-surface border border-outline-variant hover:bg-vanilla focus-visible:outline-primary',
  accent:
    'bg-secondary text-on-secondary hover:bg-primary focus-visible:outline-secondary',
  cream:
    'bg-warm-cream text-on-surface hover:bg-vanilla focus-visible:outline-warm-cream',
  'outline-light':
    'border border-soft-peach text-on-primary hover:bg-on-primary-container focus-visible:outline-soft-peach',
};

const sizeClasses: Record<ButtonSize, string> = {
  sm: 'px-gutter-md py-1.5 text-label-md',
  md: 'px-gutter-lg py-2.5 text-label-lg',
  lg: 'px-gutter-xl py-3.5 text-label-lg',
};

function getClasses(variant: ButtonVariant, size: ButtonSize, className?: string) {
  return [
    'inline-flex items-center justify-center gap-gutter-sm rounded-full font-label transition-all duration-state-change ease-state-change hover:-translate-y-0.5 active:translate-y-0 disabled:opacity-60 disabled:pointer-events-none',
    variantClasses[variant],
    sizeClasses[size],
    className || '',
  ].join(' ');
}

export function Button({
  variant = 'primary',
  size = 'md',
  className,
  children,
  ...props
}: BaseProps & React.ButtonHTMLAttributes<HTMLButtonElement>) {
  return (
    <button className={getClasses(variant, size, className)} {...props}>
      {children}
    </button>
  );
}

export function LinkButton({
  to,
  variant = 'primary',
  size = 'md',
  className,
  children,
}: BaseProps & { to: string }) {
  return (
    <Link to={to} className={getClasses(variant, size, className)}>
      {children}
    </Link>
  );
}

export function ExternalLinkButton({
  href,
  variant = 'primary',
  size = 'md',
  className,
  children,
}: BaseProps & { href: string }) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className={getClasses(variant, size, className)}
    >
      {children}
    </a>
  );
}
