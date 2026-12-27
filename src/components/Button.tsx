import React from 'react';
import { Link } from 'react-router-dom';

type ButtonVariant =
  | 'primary'
  | 'secondary'
  | 'outline-terracotta'
  | 'outline-sage'
  | 'outline-light';
type ButtonSize = 'sm' | 'md' | 'lg';

interface BaseProps {
  variant?: ButtonVariant;
  size?: ButtonSize;
  className?: string;
  children: React.ReactNode;
}

const variantClasses: Record<ButtonVariant, string> = {
  primary:
    'bg-terracotta hover:bg-terracotta-dark text-on-terracotta shadow-botanical-sm focus-visible:outline-terracotta',
  secondary:
    'bg-sage-dark hover:bg-sage text-white shadow-botanical-sm focus-visible:outline-sage-dark',
  'outline-terracotta':
    'border-2 border-terracotta text-terracotta hover:bg-terracotta hover:text-on-terracotta focus-visible:outline-terracotta',
  'outline-sage':
    'border border-sage-dark text-sage-dark hover:bg-sage-dark hover:text-white focus-visible:outline-sage-dark',
  'outline-light':
    'border border-white/80 text-white hover:bg-white hover:text-sage-dark focus-visible:outline-white',
};

const sizeClasses: Record<ButtonSize, string> = {
  sm: 'px-gutter-md py-1.5 text-label-md',
  md: 'px-gutter-lg py-2.5 text-label-lg',
  lg: 'px-gutter-xl py-2.5 text-label-lg',
};

function getClasses(variant: ButtonVariant, size: ButtonSize, className?: string) {
  return [
    'inline-flex items-center justify-center gap-gutter-sm rounded-full font-label transition-colors duration-state-change disabled:opacity-60 disabled:pointer-events-none',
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
