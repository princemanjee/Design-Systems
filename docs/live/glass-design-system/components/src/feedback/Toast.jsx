import React from 'react';
const cx=(...a)=>a.filter(Boolean).join(' ');
export function Toast({tone='neutral',title,onClose,className,children,...rest}){
  return <div role="status" className={cx('gl-toast',tone!=='neutral'&&'gl-toast--'+tone,className)} {...rest}>
    <span className="gl-toast__dot"></span>
    <div className="gl-toast__main"><span className="gl-toast__title">{title}</span>{children&&<span className="gl-toast__msg">{children}</span>}</div>
    {onClose&&<button type="button" className="gl-x" aria-label="Dismiss" onClick={onClose}>×</button>}
  </div>;
}
