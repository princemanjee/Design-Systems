import * as React from 'react';
export interface TextareaProps extends React.TextareaHTMLAttributes<HTMLTextAreaElement> {
  /** Label rendered above the control. */
  label?: React.ReactNode;
  /** Helper text below. Replaced by error when set. */
  hint?: React.ReactNode;
  /** Error message; also sets aria-invalid. */
  error?: React.ReactNode;
}
export function Textarea(props: TextareaProps): JSX.Element;
