import React from 'react';
const cx=(...a)=>a.filter(Boolean).join(' ');
export function Panel({title,actions,flush,className,children,...rest}){
  return <section className={cx('gl-panel',className)} {...rest}>
    {(title||actions)&&<header className="gl-panel__bar"><h2 className="gl-panel__title">{title}</h2>{actions&&<div className="gl-panel__actions">{actions}</div>}</header>}
    <div className="gl-panel__body" style={flush?{padding:0}:undefined}>{children}</div>
  </section>;
}
