import * as React from 'react';
export interface SectionProps extends Omit<React.HTMLAttributes<HTMLElement>, 'title'> {
  title?: React.ReactNode;
  description?: React.ReactNode;
  /** Right of the heading. */
  actions?: React.ReactNode;
}
export function Section(props: SectionProps): JSX.Element;
