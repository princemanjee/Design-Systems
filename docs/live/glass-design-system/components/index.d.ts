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
export interface BadgeProps extends React.HTMLAttributes<HTMLSpanElement> {
  tone?: 'neutral' | 'primary' | 'accent' | 'success' | 'warning' | 'danger' | 'solid';
  /** Leading status dot. */
  dot?: boolean;
}
export function Badge(props: BadgeProps): JSX.Element;
export interface DialogProps extends Omit<React.HTMLAttributes<HTMLDivElement>, 'title'> {
  open?: boolean;
  title: React.ReactNode;
  /** Right-aligned actions row. */
  footer?: React.ReactNode;
  /** Called on Escape, scrim click and the close button. */
  onClose?: () => void;
  /** Render in flow instead of fixed over the viewport (for specimens). */
  inline?: boolean;
}
export function Dialog(props: DialogProps): JSX.Element;
export interface ToastProps extends Omit<React.HTMLAttributes<HTMLDivElement>, 'title'> {
  tone?: 'neutral' | 'primary' | 'success' | 'warning' | 'danger';
  title: React.ReactNode;
  /** Shows a dismiss button. */
  onClose?: () => void;
}
export function Toast(props: ToastProps): JSX.Element;
export interface TooltipProps extends React.HTMLAttributes<HTMLSpanElement> {
  /** Tooltip text. */
  label: React.ReactNode;
  placement?: 'top' | 'bottom';
  /** Force visible (for specimens). */
  open?: boolean;
}
export function Tooltip(props: TooltipProps): JSX.Element;
export interface CheckboxProps extends React.InputHTMLAttributes<HTMLInputElement> {
  /** Text beside the control. Omit to render the bare control. */
  label?: React.ReactNode;
  /** Secondary line under the label. */
  hint?: React.ReactNode;
  /** Mixed state. */
  indeterminate?: boolean;
}
export function Checkbox(props: CheckboxProps): JSX.Element;
export interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  /** Label rendered above the control. */
  label?: React.ReactNode;
  /** Helper text below. Replaced by error when set. */
  hint?: React.ReactNode;
  /** Error message; also sets aria-invalid. */
  error?: React.ReactNode;
}
export function Input(props: InputProps): JSX.Element;
export interface RadioProps extends React.InputHTMLAttributes<HTMLInputElement> {
  /** Text beside the control. Omit to render the bare control. */
  label?: React.ReactNode;
  /** Secondary line under the label. */
  hint?: React.ReactNode;
}
export function Radio(props: RadioProps): JSX.Element;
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
export interface SliderProps extends Omit<React.InputHTMLAttributes<HTMLInputElement>, 'value' | 'defaultValue'> {
  min?: number;
  max?: number;
  value?: number;
  defaultValue?: number;
  /** Paint the track with the hue spectrum (used by the Prism panel). */
  hue?: boolean;
}
export function Slider(props: SliderProps): JSX.Element;
export interface SwitchProps extends React.InputHTMLAttributes<HTMLInputElement> {
  /** Text beside the control. Omit to render the bare control. */
  label?: React.ReactNode;
  /** Secondary line under the label. */
  hint?: React.ReactNode;
}
export function Switch(props: SwitchProps): JSX.Element;
export interface TextareaProps extends React.TextareaHTMLAttributes<HTMLTextAreaElement> {
  /** Label rendered above the control. */
  label?: React.ReactNode;
  /** Helper text below. Replaced by error when set. */
  hint?: React.ReactNode;
  /** Error message; also sets aria-invalid. */
  error?: React.ReactNode;
}
export function Textarea(props: TextareaProps): JSX.Element;
export interface NavLink { id?: string; label: React.ReactNode; href?: string; active?: boolean; disabled?: boolean }
export interface NavBarProps extends React.HTMLAttributes<HTMLElement> {
  /** Brand name or mark, left. */
  brand?: React.ReactNode;
  links?: NavLink[];
  /** Right-aligned slot, usually Buttons. */
  actions?: React.ReactNode;
  /** If set, link clicks are intercepted and passed here. */
  onNavigate?: (link: NavLink) => void;
}
export function NavBar(props: NavBarProps): JSX.Element;
export interface TabItem { id: string; label: React.ReactNode; content?: React.ReactNode; disabled?: boolean }
export interface TabsProps extends Omit<React.HTMLAttributes<HTMLDivElement>, 'onChange' | 'defaultValue'> {
  items: TabItem[];
  value?: string;
  defaultValue?: string;
  onChange?: (id: string) => void;
}
export function Tabs(props: TabsProps): JSX.Element;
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
export interface CardProps extends Omit<React.HTMLAttributes<HTMLElement>, 'title'> {
  title?: React.ReactNode;
  description?: React.ReactNode;
  /** Bottom row, usually Buttons or Badges. */
  footer?: React.ReactNode;
  /** Renders as a button with hover lift and press. */
  interactive?: boolean;
  selected?: boolean;
  disabled?: boolean;
}
export function Card(props: CardProps): JSX.Element;
export interface ListRowProps extends Omit<React.HTMLAttributes<HTMLElement>, 'title'> {
  title: React.ReactNode;
  subtitle?: React.ReactNode;
  /** Left slot (avatar, checkbox). */
  leading?: React.ReactNode;
  /** Right slot (badge, value, switch). */
  trailing?: React.ReactNode;
  selected?: boolean;
  disabled?: boolean;
}
export function ListRow(props: ListRowProps): JSX.Element;
export interface PanelProps extends Omit<React.HTMLAttributes<HTMLElement>, 'title'> {
  /** Title bar text. Omit both title and actions for a bare pane. */
  title?: React.ReactNode;
  /** Right side of the title bar. */
  actions?: React.ReactNode;
  /** Remove body padding (for tables and lists). */
  flush?: boolean;
}
export function Panel(props: PanelProps): JSX.Element;
export interface SectionProps extends Omit<React.HTMLAttributes<HTMLElement>, 'title'> {
  title?: React.ReactNode;
  description?: React.ReactNode;
  /** Right of the heading. */
  actions?: React.ReactNode;
}
export function Section(props: SectionProps): JSX.Element;
export interface TableColumn<Row = any> { key: string; label: React.ReactNode; align?: 'left' | 'right'; render?: (row: Row) => React.ReactNode }
export interface TableProps<Row = any> extends React.HTMLAttributes<HTMLDivElement> {
  columns: TableColumn<Row>[];
  rows: Row[];
  /** Field used as the row key. Default "id". */
  rowKey?: string;
  selectedKey?: string | number;
  onRowClick?: (row: Row) => void;
}
export function Table(props: TableProps): JSX.Element;
