import React from 'react';
export function Field({label,hint,error,htmlFor,children}){
  return <div className="gl-field">
    {label&&<label className="gl-field__label" htmlFor={htmlFor}>{label}</label>}
    {children}
    {error?<span className="gl-field__error">{error}</span>:hint?<span className="gl-field__hint">{hint}</span>:null}
  </div>;
}
