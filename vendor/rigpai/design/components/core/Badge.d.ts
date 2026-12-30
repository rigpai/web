import { ReactNode } from 'react';

/**
 * Small label for status, category or a count. A tool may add variants of its own.
 */
export interface BadgeProps {
  variant?: 'default' | 'inverse';
  size?: 'sm' | 'md';
  /** Prepends a small colored dot */
  dot?: boolean;
  children: ReactNode;
}

export declare function Badge(props: BadgeProps): JSX.Element;
