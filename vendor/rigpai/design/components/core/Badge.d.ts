import { ReactNode } from 'react';

/**
 * Small label for status, category or a count. `tone-1` and `tone-2` are the brand's first and
 * second hue. They set one label apart from another, and mean nothing by themselves. A tool may
 * add variants of its own.
 */
export interface BadgeProps {
  variant?: 'default' | 'tone-1' | 'tone-2' | 'inverse';
  size?: 'sm' | 'md';
  /** Prepends a small colored dot */
  dot?: boolean;
  children: ReactNode;
}

export declare function Badge(props: BadgeProps): JSX.Element;
