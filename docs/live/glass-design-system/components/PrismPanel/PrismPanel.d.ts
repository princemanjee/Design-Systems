import * as React from 'react';
export interface PrismState { mode: 'light' | 'dark' | 'hybrid' | 'system'; mix: 'analogous' | 'split' | 'complement'; hue: number; contrast: 'aa' | 'aaa'; chroma: number; swatch: string | null; palette: string | null }
export interface PrismPanelProps {
  /** Style name shown right of the title. Default "Glass". */
  subtitle?: string;
  /** Start with the panel open. */
  defaultOpen?: boolean;
}
/** Live theme control: 48px round trigger fixed bottom-left, panel above it. Mount once per page. */
export function PrismPanel(props: PrismPanelProps): JSX.Element;
export const PrismTheme: {
  key: string;
  defaults: PrismState;
  swatches: Array<{ name: string; l: number; c: number; h: number }>;
  palettes: Array<{ name: string; colors: string[] }>;
  compute(state: PrismState): { attrs: Record<string, string | null>; vars: Record<string, string> };
  apply(state: PrismState, root?: HTMLElement): void;
  load(): PrismState;
  save(state: PrismState): void;
};
