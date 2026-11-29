import React from 'react';
import {Field} from './Field.jsx';
const cx=(...a)=>a.filter(Boolean).join(' ');
export function Select({label,hint,error,options,placeholder,id,className,children,...rest}){
  const auto=React.useId();const fid=id||auto;
  return <Field label={label} hint={hint} error={error} htmlFor={fid}><span className="gl-select-wrap"><select id={fid} className={cx('gl-select',className)} aria-invalid={error?true:undefined} {...rest}>
    {placeholder&&<option value="">{placeholder}</option>}
    {options?options.map(o=>{const v=typeof o==='string'?{value:o,label:o}:o;return <option key={v.value} value={v.value} disabled={v.disabled}>{v.label}</option>;}):children}
  </select></span></Field>;
}
