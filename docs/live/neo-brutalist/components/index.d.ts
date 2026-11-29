/* Neo Brutalist: components are CSS classes (see each component's README). bundle.js exposes the Prism controller and the palette engine. */
export type PrismMode = 'light' | 'dark' | 'hybrid' | 'system';
export interface PrismState {
  mode: PrismMode;
  mixing: 'analogous' | 'split' | 'complement';
  /** Terminal only: the accent stays the phosphor until a mixing model is picked. */
  mixChosen: boolean;
  /** 0 to 360. */
  hue: number;
  contrast: 'AA' | 'AAA';
  /** Chroma level relative to the default (1). Set by a swatch. */
  chroma: number;
  swatch: string | null;
  palette: string | null;
}
export interface GeneratedPalette {
  mode: 'light' | 'dark' | 'hybrid';
  /** [role, colour or "{alias}"] in token order. */
  colors: Array<[string, { L: number; C: number; h: number; a?: number } | string]>;
  shadows: Array<[string, string]>;
}
export interface PrismMountOptions { open?: boolean; target?: HTMLElement }
export interface PrismController {
  mount(options?: PrismMountOptions): PrismController;
  readonly state: PrismState;
  set(patch: Partial<PrismState>): void;
  reset(): void;
  open(): void;
  close(): void;
  generate(state?: Partial<PrismState>, mode?: 'light' | 'dark' | 'hybrid'): GeneratedPalette;
}
declare global {
  interface Window {
    NeoBrutalist: {
      Prism: PrismController;
      engine: { css(c: object): string; contrast(a: object, b: object): number };
      /** Component name to its base class. */
      classes: Record<string, string>;
    };
  }
}
