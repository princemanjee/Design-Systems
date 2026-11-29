import React from 'react';
import {Field} from './Field.jsx';
const cx=(...a)=>a.filter(Boolean).join(' ');
export function Textarea({label,hint,error,id,className,...rest}){
  const auto=React.useId();const fid=id||auto;
  return <Field label={label} hint={hint} error={error} htmlFor={fid}><textarea id={fid} className={cx('gl-textarea',className)} aria-invalid={error?true:undefined} {...rest}/></Field>;
}
