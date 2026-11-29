import * as React from 'react';
export interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  /** Label rendered above the control. */
  label?: React.ReactNode;
  /** Helper text below. Replaced by error when set. */
  hint?: React.ReactNode;
  /** Error message; also sets aria-invalid. */
  error?: React.ReactNode;
}
export function Input(props: InputProps): JSX.Element;
