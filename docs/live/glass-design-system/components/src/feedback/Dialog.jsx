import React from 'react';
const cx=(...a)=>a.filter(Boolean).join(' ');
export function Dialog({open=true,title,footer,onClose,inline,className,children,...rest}){
  const id=React.useId();
  React.useEffect(()=>{if(!open||inline||!onClose)return;const k=e=>{if(e.key==='Escape')onClose();};document.addEventListener('keydown',k);return()=>document.removeEventListener('keydown',k);},[open,inline,onClose]);
  if(!open)return null;
  return <div className={cx('gl-scrim',inline&&'gl-scrim--inline')} onMouseDown={e=>{if(e.target===e.currentTarget&&onClose)onClose();}}>
    <div role="dialog" aria-modal={inline?undefined:true} aria-labelledby={id} className={cx('gl-dialog',className)} {...rest}>
      <div className="gl-dialog__head"><h2 id={id} className="gl-dialog__title">{title}</h2>{onClose&&<button type="button" className="gl-x" aria-label="Close" onClick={onClose}>×</button>}</div>
      <div className="gl-dialog__body">{children}</div>
      {footer&&<div className="gl-dialog__foot">{footer}</div>}
    </div>
  </div>;
}
