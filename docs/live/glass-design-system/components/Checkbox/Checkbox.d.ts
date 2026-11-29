import * as React from 'react';
export interface CheckboxProps extends React.InputHTMLAttributes<HTMLInputElement> {
  /** Text beside the control. Omit to render the bare control. */
  label?: React.ReactNode;
  /** Secondary line under the label. */
  hint?: React.ReactNode;
  /** Mixed state. */
  indeterminate?: boolean;
}
export function Checkbox(props: CheckboxProps): JSX.Element;
