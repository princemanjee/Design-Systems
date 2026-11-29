import * as React from 'react';
export interface ListRowProps extends Omit<React.HTMLAttributes<HTMLElement>, 'title'> {
  title: React.ReactNode;
  subtitle?: React.ReactNode;
  /** Left slot (avatar, checkbox). */
  leading?: React.ReactNode;
  /** Right slot (badge, value, switch). */
  trailing?: React.ReactNode;
  selected?: boolean;
  disabled?: boolean;
}
export function ListRow(props: ListRowProps): JSX.Element;
