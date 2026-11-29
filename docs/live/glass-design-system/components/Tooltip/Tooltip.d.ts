import * as React from 'react';
export interface TooltipProps extends React.HTMLAttributes<HTMLSpanElement> {
  /** Tooltip text. */
  label: React.ReactNode;
  placement?: 'top' | 'bottom';
  /** Force visible (for specimens). */
  open?: boolean;
}
export function Tooltip(props: TooltipProps): JSX.Element;
