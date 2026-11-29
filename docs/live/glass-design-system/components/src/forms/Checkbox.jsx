import React from 'react';
const cx=(...a)=>a.filter(Boolean).join(' ');
export function Checkbox({label,hint,indeterminate,className,...rest}){
  const ref=React.useRef(null);React.useEffect(()=>{if(ref.current)ref.current.indeterminate=!!indeterminate;},[indeterminate]);
  const input=<input ref={ref} type="checkbox" className={cx('gl-check',className)} {...rest}/>;
  if(!label)return input;
  return <label className="gl-choice">{input}<span className="gl-choice__text"><span>{label}</span>{hint&&<span className="gl-choice__hint">{hint}</span>}</span></label>;
}
