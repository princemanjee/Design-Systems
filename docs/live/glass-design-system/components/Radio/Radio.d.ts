import * as React from 'react';
export interface RadioProps extends React.InputHTMLAttributes<HTMLInputElement> {
  /** Text beside the control. Omit to render the bare control. */
  label?: React.ReactNode;
  /** Secondary line under the label. */
  hint?: React.ReactNode;
}
export function Radio(props: RadioProps): JSX.Element;
