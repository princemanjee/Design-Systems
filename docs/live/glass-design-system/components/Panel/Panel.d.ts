import * as React from 'react';
export interface PanelProps extends Omit<React.HTMLAttributes<HTMLElement>, 'title'> {
  /** Title bar text. Omit both title and actions for a bare pane. */
  title?: React.ReactNode;
  /** Right side of the title bar. */
  actions?: React.ReactNode;
  /** Remove body padding (for tables and lists). */
  flush?: boolean;
}
export function Panel(props: PanelProps): JSX.Element;
