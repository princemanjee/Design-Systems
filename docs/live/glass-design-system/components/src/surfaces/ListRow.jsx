import React from 'react';
const cx=(...a)=>a.filter(Boolean).join(' ');
export function ListRow({title,subtitle,leading,trailing,selected,disabled,onClick,className,...rest}){
  const Tag=onClick?'button':'div';
  return <Tag type={onClick?'button':undefined} className={cx('gl-row',onClick&&'gl-row--interactive',className)} aria-selected={selected||undefined} aria-disabled={disabled||undefined} disabled={onClick?disabled:undefined} onClick={onClick} {...rest}>
    {leading}
    <span className="gl-row__main"><span className="gl-row__title">{title}</span>{subtitle&&<span className="gl-row__sub">{subtitle}</span>}</span>
    {trailing&&<span className="gl-row__trail">{trailing}</span>}
  </Tag>;
}
