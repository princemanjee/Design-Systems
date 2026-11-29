import React from 'react';
const cx=(...a)=>a.filter(Boolean).join(' ');
export function Button({variant='secondary',size='md',block,selected,className,children,...rest}){
  return <button type="button" className={cx('gl-btn','gl-btn--'+variant,size!=='md'&&'gl-btn--'+size,block&&'gl-btn--block',className)} aria-pressed={selected==null?undefined:!!selected} {...rest}>{children}</button>;
}
