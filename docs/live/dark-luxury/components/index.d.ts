import type * as React from 'react';
type State = 'rest' | 'hover' | 'pressed' | 'focus' | 'disabled' | 'selected';
type Tone = 'neutral' | 'primary' | 'accent' | 'success' | 'warning' | 'danger';
type Option = string | { value: string; label: string; disabled?: boolean };
/** Preview-only: `state` forces a visual state; real use relies on the pointer, keyboard and props. */
export interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> { variant?: 'primary' | 'secondary' | 'ghost' | 'danger'; size?: 'sm'; block?: boolean; icon?: boolean; selected?: boolean; state?: State }
export declare function Button(props: ButtonProps): React.ReactElement;
export interface TextInputProps extends React.InputHTMLAttributes<HTMLInputElement> { label?: string; hint?: string; state?: State }
export declare function TextInput(props: TextInputProps): React.ReactElement;
export interface TextareaProps extends React.TextareaHTMLAttributes<HTMLTextAreaElement> { label?: string; hint?: string; state?: State }
export declare function Textarea(props: TextareaProps): React.ReactElement;
export interface SelectProps extends React.SelectHTMLAttributes<HTMLSelectElement> { label?: string; hint?: string; options: Option[]; state?: State }
export declare function Select(props: SelectProps): React.ReactElement;
export interface CheckboxProps extends React.InputHTMLAttributes<HTMLInputElement> { label?: React.ReactNode; state?: State }
export declare function Checkbox(props: CheckboxProps): React.ReactElement;
export interface RadioProps extends React.InputHTMLAttributes<HTMLInputElement> { label?: React.ReactNode; state?: State }
export declare function Radio(props: RadioProps): React.ReactElement;
export interface SwitchProps { label?: React.ReactNode; checked?: boolean; defaultChecked?: boolean; onChange?: (next: boolean) => void; disabled?: boolean; 'aria-label'?: string; state?: State }
export declare function Switch(props: SwitchProps): React.ReactElement;
export interface SliderProps { label?: string; min?: number; max?: number; step?: number; value?: number; defaultValue?: number; onChange?: (value: number) => void; format?: (value: number) => string; disabled?: boolean; state?: State }
export declare function Slider(props: SliderProps): React.ReactElement;
export interface SegmentedControlProps { options: Option[]; value?: string; defaultValue?: string; onChange?: (value: string) => void; block?: boolean; disabled?: boolean; 'aria-label': string; state?: State; forceIndex?: number }
export declare function SegmentedControl(props: SegmentedControlProps): React.ReactElement;
export interface TabsProps { tabs: { label: string; content?: React.ReactNode; disabled?: boolean }[]; index?: number; defaultIndex?: number; onChange?: (index: number) => void; 'aria-label'?: string; hidePanels?: boolean; state?: State; forceIndex?: number }
export declare function Tabs(props: TabsProps): React.ReactElement;
export interface CardProps { title?: React.ReactNode; body?: React.ReactNode; footer?: React.ReactNode; children?: React.ReactNode; onClick?: () => void; interactive?: boolean; selected?: boolean; state?: State }
export declare function Card(props: CardProps): React.ReactElement;
export interface PanelProps { title?: React.ReactNode; actions?: React.ReactNode; footer?: React.ReactNode; children?: React.ReactNode; titleAs?: 'h2' | 'h3' | 'h4' }
export declare function Panel(props: PanelProps): React.ReactElement;
export interface SectionProps { title: React.ReactNode; lead?: React.ReactNode; id?: string; divider?: boolean; children?: React.ReactNode }
export declare function Section(props: SectionProps): React.ReactElement;
export interface NavBarProps { brand: React.ReactNode; brandHref?: string; items: { label: string; href?: string; current?: boolean; disabled?: boolean; onClick?: () => void }[]; end?: React.ReactNode; 'aria-label'?: string; state?: State; forceIndex?: number }
export declare function NavBar(props: NavBarProps): React.ReactElement;
export interface ListRowProps { title: React.ReactNode; meta?: React.ReactNode; lead?: React.ReactNode; trail?: React.ReactNode; onClick?: () => void; selected?: boolean; disabled?: boolean; state?: State }
export declare function ListRow(props: ListRowProps): React.ReactElement;
export declare function List(props: { children: React.ReactNode; 'aria-label'?: string }): React.ReactElement;
export interface BadgeProps { tone?: Tone; solid?: boolean; bead?: boolean; children: React.ReactNode }
export declare function Badge(props: BadgeProps): React.ReactElement;
export interface TooltipProps { label: string; open?: boolean; children: React.ReactElement }
export declare function Tooltip(props: TooltipProps): React.ReactElement;
export interface DialogProps { open: boolean; title: React.ReactNode; onClose?: () => void; actions?: React.ReactNode; inline?: boolean; children?: React.ReactNode }
export declare function Dialog(props: DialogProps): React.ReactElement | null;
export interface ToastProps { tone?: 'info' | 'success' | 'warning' | 'danger'; title: React.ReactNode; onClose?: () => void; children?: React.ReactNode }
export declare function Toast(props: ToastProps): React.ReactElement;
export interface TableProps { columns: { key: string; label: string; numeric?: boolean; render?: (row: any) => React.ReactNode }[]; rows: any[]; caption?: React.ReactNode; selectable?: boolean; selectedIndex?: number; onSelect?: (index: number) => void; rowStates?: State[] }
export declare function Table(props: TableProps): React.ReactElement;
export interface PrismProps { inline?: boolean; defaultOpen?: boolean }
/** The family theme control: mount once per page. */
export declare function Prism(props: PrismProps): React.ReactElement;
declare global { interface Window { DarkLuxury: { Button: typeof Button; TextInput: typeof TextInput; Textarea: typeof Textarea; Select: typeof Select; Checkbox: typeof Checkbox; Radio: typeof Radio; Switch: typeof Switch; Slider: typeof Slider; SegmentedControl: typeof SegmentedControl; Tabs: typeof Tabs; Card: typeof Card; Panel: typeof Panel; Section: typeof Section; NavBar: typeof NavBar; ListRow: typeof ListRow; List: typeof List; Badge: typeof Badge; Tooltip: typeof Tooltip; Dialog: typeof Dialog; Toast: typeof Toast; Table: typeof Table; Prism: typeof Prism } } }
