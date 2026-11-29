// Hyperreal 3D: component props. Documentation, not type-checked.
import * as React from 'react';
type State = 'hover' | 'pressed' | 'focus' | null;
export interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> { variant?: 'primary' | 'secondary' | 'ghost' | 'danger'; size?: 'sm'; selected?: boolean; state?: State; }
export interface TextInputProps extends React.InputHTMLAttributes<HTMLInputElement> { label: React.ReactNode; hint?: React.ReactNode; invalid?: boolean; state?: State; }
export interface TextareaProps extends React.TextareaHTMLAttributes<HTMLTextAreaElement> { label: React.ReactNode; hint?: React.ReactNode; invalid?: boolean; state?: State; }
export interface SelectProps extends React.SelectHTMLAttributes<HTMLSelectElement> { label: React.ReactNode; options: Array<string | { value: string; label: string }>; hint?: React.ReactNode; state?: State; }
export interface CheckboxProps extends React.InputHTMLAttributes<HTMLInputElement> { label: React.ReactNode; state?: State; }
export interface RadioProps extends React.InputHTMLAttributes<HTMLInputElement> { label: React.ReactNode; state?: State; }
export interface SwitchProps { label: React.ReactNode; checked?: boolean; defaultChecked?: boolean; onChange?: (on: boolean) => void; disabled?: boolean; state?: State; }
export interface SliderProps { label: React.ReactNode; min?: number; max?: number; step?: number; value?: number; defaultValue?: number; onChange?: (v: number) => void; format?: (v: number) => string; disabled?: boolean; state?: State; }
export interface SegmentedControlProps { label: string; options: Array<string | { value: string; label: string; disabled?: boolean }>; value?: string; defaultValue?: string; onChange?: (v: string) => void; disabled?: boolean; }
export interface TabsProps { label: string; tabs: Array<{ id: string; label: string; content: React.ReactNode; disabled?: boolean }>; defaultTab?: string; value?: string; onChange?: (id: string) => void; }
export interface NavBarProps { brand: React.ReactNode; items: Array<{ label: string; href?: string; current?: boolean; onClick?: () => void }>; actions?: React.ReactNode; label?: string; }
export interface CardProps extends React.HTMLAttributes<HTMLElement> { title?: React.ReactNode; eyebrow?: React.ReactNode; footer?: React.ReactNode; interactive?: boolean; selected?: boolean; state?: State; }
export interface PanelProps { title?: React.ReactNode; actions?: React.ReactNode; children?: React.ReactNode; }
export interface SectionProps { title?: React.ReactNode; description?: React.ReactNode; nested?: boolean; children?: React.ReactNode; }
export interface ListProps { label?: string; children?: React.ReactNode; }
export interface ListRowProps { title: React.ReactNode; meta?: React.ReactNode; leading?: React.ReactNode; trailing?: React.ReactNode; selected?: boolean; disabled?: boolean; interactive?: boolean; onClick?: () => void; state?: State; }
export interface TableProps { columns: Array<{ key: string; label: string; align?: 'end'; render?: (row: any) => React.ReactNode }>; rows: any[]; caption?: string; selectedRow?: number; selectable?: boolean; }
export interface BadgeProps { tone?: 'neutral' | 'primary' | 'success' | 'warning' | 'danger'; children?: React.ReactNode; }
export interface TooltipProps { content: React.ReactNode; open?: boolean; placement?: 'top' | 'bottom'; children: React.ReactElement; }
export interface DialogProps { open: boolean; title: React.ReactNode; onClose?: () => void; actions?: React.ReactNode; contained?: boolean; children?: React.ReactNode; }
export interface ToastProps { tone?: 'neutral' | 'success' | 'warning' | 'danger'; title?: React.ReactNode; onClose?: () => void; closeLabel?: string; children?: React.ReactNode; }
export interface PrismPanelProps { defaultOpen?: boolean; }
export interface PrismState { mode: 'light' | 'dark' | 'hybrid' | 'system'; mix: 'analogous' | 'split' | 'complement'; hue: number; contrast: 'AA' | 'AAA'; chroma: number; swatch: string | null; palette: string | null; }
export interface PrismEngine { defaults: PrismState; getState(): PrismState; set(patch: Partial<PrismState>): PrismState; apply(s: PrismState): PrismState; reset(): PrismState; restore(): PrismState; compute(s: Partial<PrismState>, mode?: string): Record<string, string>; subscribe(f: (s: PrismState) => void): () => void; storageKey: string; }
declare global { interface Window { Hyperreal3D: { engine: PrismEngine; [component: string]: any } } }
