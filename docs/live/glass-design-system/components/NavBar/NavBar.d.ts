import * as React from 'react';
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
