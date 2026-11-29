import React from 'react';
const cx=(...a)=>a.filter(Boolean).join(' ');
export function Badge({tone='neutral',dot,className,children,...rest}){
  return <span className={cx('gl-badge',tone!=='neutral'&&'gl-badge--'+tone,className)} {...rest}>{dot&&<span className="gl-badge__dot"></span>}{children}</span>;
}
