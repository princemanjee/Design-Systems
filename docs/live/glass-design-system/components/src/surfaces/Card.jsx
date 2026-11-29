import React from 'react';
const cx=(...a)=>a.filter(Boolean).join(' ');
export function Card({title,description,footer,interactive,selected,className,children,...rest}){
  const Tag=interactive?'button':'div';
  return <Tag type={interactive?'button':undefined} className={cx('gl-card',interactive&&'gl-card--interactive',!interactive&&selected&&'gl-card--selected',className)} aria-pressed={interactive&&selected!=null?!!selected:undefined} {...rest}>
    {title&&<h3 className="gl-card__title">{title}</h3>}
    {description&&<p className="gl-card__desc">{description}</p>}
    {children}
    {footer&&<div className="gl-card__footer">{footer}</div>}
  </Tag>;
}
