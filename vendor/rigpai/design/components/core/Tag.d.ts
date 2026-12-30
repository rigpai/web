import { ReactNode } from 'react';

/**
 * Removable label chip. Use for lists the reader can edit. For read-only labels use Badge
 * instead. `tone-1` and `tone-2` are the brand's first and second hue, and mean nothing by
 * themselves. A tool may add variants of its own.
 */
export interface TagProps {
  children: ReactNode;
  /** If provided, renders a remove (×) button */
  onRemove?: () => void;
  variant?: 'default' | 'tone-1' | 'tone-2';
  disabled?: boolean;
}

export declare function Tag(props: TagProps): JSX.Element;
