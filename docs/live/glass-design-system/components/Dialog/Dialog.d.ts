import * as React from 'react';
export interface DialogProps extends Omit<React.HTMLAttributes<HTMLDivElement>, 'title'> {
  open?: boolean;
  title: React.ReactNode;
  /** Right-aligned actions row. */
  footer?: React.ReactNode;
  /** Called on Escape, scrim click and the close button. */
  onClose?: () => void;
  /** Render in flow instead of fixed over the viewport (for specimens). */
  inline?: boolean;
}
export function Dialog(props: DialogProps): JSX.Element;
