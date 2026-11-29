import React from 'react';
const cx=(...a)=>a.filter(Boolean).join(' ');
export function Tooltip({label,placement='top',open,className,children,...rest}){
  const id=React.useId();
  return <span className={cx('gl-tip-wrap',className)} aria-describedby={id} {...rest}>{children}<span role="tooltip" id={id} className={cx('gl-tip',placement==='bottom'&&'gl-tip--bottom',open&&'gl-tip--open')}>{label}</span></span>;
}
