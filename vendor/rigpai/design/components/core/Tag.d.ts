import { ReactNode } from 'react';

/**
 * Removable label chip. Use for lists the reader can edit. For read-only labels use Badge
 * instead. A tool may add variants of its own.
 */
export interface TagProps {
  children: ReactNode;
  /** If provided, renders a remove (×) button */
  onRemove?: () => void;
  variant?: 'default';
  disabled?: boolean;
}

export declare function Tag(props: TagProps): JSX.Element;
