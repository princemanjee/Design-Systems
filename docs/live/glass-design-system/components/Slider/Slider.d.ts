import * as React from 'react';
export interface SliderProps extends Omit<React.InputHTMLAttributes<HTMLInputElement>, 'value' | 'defaultValue'> {
  min?: number;
  max?: number;
  value?: number;
  defaultValue?: number;
  /** Paint the track with the hue spectrum (used by the Prism panel). */
  hue?: boolean;
}
export function Slider(props: SliderProps): JSX.Element;
