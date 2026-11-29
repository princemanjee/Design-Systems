import React from 'react';
const cx=(...a)=>a.filter(Boolean).join(' ');
export function Section({title,description,actions,className,children,...rest}){
  return <section className={cx('gl-section',className)} {...rest}>
    {(title||actions)&&<div className="gl-section__head"><div>{title&&<h2 className="gl-section__title">{title}</h2>}{description&&<p className="gl-section__desc">{description}</p>}</div>{actions}</div>}
    {children}
  </section>;
}
