import React from 'react';

const VARIANTS = {
  default:   { background: 'var(--surface-overlay)', color: 'var(--text-secondary)', border: '1px solid var(--border-ui)'       },
  inverse:   { background: 'var(--surface-inverse)', color: 'var(--text-inverse)', border: '1px solid transparent'           },
};

export function Badge({ variant = 'default', size = 'md', dot = false, children }) {
  const sizeStyle = size === 'sm'
    ? { padding: '1px 5px', fontSize: 'var(--text-2xs)' }
    : { padding: '2px 7px', fontSize: 'var(--text-xs)'  };

  return (
    <span style={{
      display: 'inline-flex', alignItems: 'center', gap: '4px',
      borderRadius: 'var(--radius-sm)', fontFamily: 'var(--font-ui)',
      fontWeight: 500, whiteSpace: 'nowrap', lineHeight: 1.4,
      ...sizeStyle,
      ...(VARIANTS[variant] || VARIANTS.default),
    }}>
      {dot && (
        <span style={{
          width: '5px', height: '5px', borderRadius: '50%',
          background: 'currentColor', flexShrink: 0,
        }} />
      )}
      {children}
    </span>
  );
}
