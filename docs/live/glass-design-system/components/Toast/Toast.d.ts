import * as React from 'react';
export interface ToastProps extends Omit<React.HTMLAttributes<HTMLDivElement>, 'title'> {
  tone?: 'neutral' | 'primary' | 'success' | 'warning' | 'danger';
  title: React.ReactNode;
  /** Shows a dismiss button. */
  onClose?: () => void;
}
export function Toast(props: ToastProps): JSX.Element;
