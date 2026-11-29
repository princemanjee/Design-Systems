import * as React from 'react';
export interface SelectOption { value: string; label: string; disabled?: boolean }
export interface SelectProps extends React.SelectHTMLAttributes<HTMLSelectElement> {
  /** Label rendered above the control. */
  label?: React.ReactNode;
  /** Helper text below. Replaced by error when set. */
  hint?: React.ReactNode;
  /** Error message; also sets aria-invalid. */
  error?: React.ReactNode;
  /** Options as strings or {value,label}. Alternatively pass <option> children. */
  options?: Array<string | SelectOption>;
  /** Empty first option. */
  placeholder?: string;
}
export function Select(props: SelectProps): JSX.Element;
