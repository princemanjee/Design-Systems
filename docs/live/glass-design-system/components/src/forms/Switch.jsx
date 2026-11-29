import React from 'react';
const cx=(...a)=>a.filter(Boolean).join(' ');
export function Switch({label,hint,className,...rest}){
  const input=<input type="checkbox" role="switch" className={cx('gl-switch',className)} {...rest}/>;
  if(!label)return input;
  return <label className="gl-choice">{input}<span className="gl-choice__text"><span>{label}</span>{hint&&<span className="gl-choice__hint">{hint}</span>}</span></label>;
}
