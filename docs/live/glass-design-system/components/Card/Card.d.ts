import * as React from 'react';
export interface CardProps extends Omit<React.HTMLAttributes<HTMLElement>, 'title'> {
  title?: React.ReactNode;
  description?: React.ReactNode;
  /** Bottom row, usually Buttons or Badges. */
  footer?: React.ReactNode;
  /** Renders as a button with hover lift and press. */
  interactive?: boolean;
  selected?: boolean;
  disabled?: boolean;
}
export function Card(props: CardProps): JSX.Element;
