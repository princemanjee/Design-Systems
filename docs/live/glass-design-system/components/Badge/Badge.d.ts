import * as React from 'react';
export interface BadgeProps extends React.HTMLAttributes<HTMLSpanElement> {
  tone?: 'neutral' | 'primary' | 'accent' | 'success' | 'warning' | 'danger' | 'solid';
  /** Leading status dot. */
  dot?: boolean;
}
export function Badge(props: BadgeProps): JSX.Element;
