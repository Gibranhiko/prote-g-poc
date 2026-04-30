import type { ReactNode } from 'react';

interface ButtonProps {
  children: ReactNode;
  onClick?: () => void;
  variant?: 'primary' | 'outline';
}

export function Button({ children, onClick, variant = 'primary' }: ButtonProps) {
  const isPrimary = variant === 'primary';
  return (
    <button
      onClick={onClick}
      style={{
        backgroundColor: isPrimary ? 'var(--color-primary)' : 'transparent',
        color: isPrimary ? '#fff' : 'var(--color-primary)',
        border: '2px solid var(--color-primary)',
        borderRadius: 'var(--border-radius)',
        padding: '10px 24px',
        fontWeight: 600,
        cursor: 'pointer',
        fontSize: '15px',
        transition: 'opacity 0.15s',
      }}
    >
      {children}
    </button>
  );
}
