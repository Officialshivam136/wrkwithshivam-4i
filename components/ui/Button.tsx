import { cn } from '@/lib/utils';
import Link from 'next/link';

interface ButtonProps {
  children: React.ReactNode;
  href?: string;
  onClick?: () => void;
  variant?: 'primary' | 'secondary';
  size?: 'default' | 'lg';
  className?: string;
  type?: 'button' | 'submit';
  disabled?: boolean;
  ariaLabel?: string;
  'data-cursor'?: string;
}

export function Button({
  children,
  href,
  onClick,
  variant = 'primary',
  size = 'default',
  className,
  type = 'button',
  disabled = false,
  ariaLabel,
  'data-cursor': dataCursor,
}: ButtonProps) {
  const baseStyles = cn(
    'inline-flex items-center justify-center font-medium transition-colors duration-200 rounded-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-bg-primary disabled:opacity-50 disabled:pointer-events-none',
    variant === 'primary' &&
      'bg-[var(--btn-primary-bg)] text-[var(--btn-primary-fg)] hover:bg-[var(--btn-primary-hover)]',
    variant === 'secondary' &&
      'border border-border-light bg-transparent text-text-primary hover:bg-bg-elevated',
    size === 'default' && 'px-5 py-2.5 text-sm',
    size === 'lg' && 'px-6 py-3 text-sm sm:text-base',
    className
  );

  if (href) {
    const isExternal = href.startsWith('http');
    if (isExternal) {
      return (
        <a href={href} className={baseStyles} target="_blank" rel="noopener noreferrer" aria-label={ariaLabel} data-cursor={dataCursor}>
          {children}
        </a>
      );
    }
    return (
      <Link href={href} className={baseStyles} aria-label={ariaLabel} data-cursor={dataCursor}>
        {children}
      </Link>
    );
  }

  return (
    <button type={type} onClick={onClick} className={baseStyles} disabled={disabled} aria-label={ariaLabel} data-cursor={dataCursor}>
      {children}
    </button>
  );
}
