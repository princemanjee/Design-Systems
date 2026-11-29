import * as React from 'react';
export interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  /** primary = filled brand; secondary = glass chip (default); ghost = no surface until hover; danger = destructive. */
  variant?: 'primary' | 'secondary' | 'ghost' | 'danger';
  size?: 'sm' | 'md' | 'lg';
  /** Full width. */
  block?: boolean;
  /** Toggle state; renders aria-pressed. */
  selected?: boolean;
}
export function Button(props: ButtonProps): JSX.Element;
