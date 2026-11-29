import * as React from 'react';
export interface SegmentOption { value: string; label: React.ReactNode; title?: string; disabled?: boolean }
export interface SegmentedControlProps extends Omit<React.HTMLAttributes<HTMLDivElement>, 'onChange' | 'defaultValue'> {
  options: Array<string | SegmentOption>;
  value?: string;
  defaultValue?: string;
  onChange?: (value: string) => void;
  /** Stretch to container width with equal segments. */
  block?: boolean;
  disabled?: boolean;
}
export function SegmentedControl(props: SegmentedControlProps): JSX.Element;
