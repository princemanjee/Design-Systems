import React from 'react';
const cx=(...a)=>a.filter(Boolean).join(' ');
export function SegmentedControl({options,value,defaultValue,onChange,block,disabled,className,...rest}){
  const opts=options.map(o=>typeof o==='string'?{value:o,label:o}:o);
  const [inner,setInner]=React.useState(defaultValue!=null?defaultValue:opts[0]&&opts[0].value);
  const v=value!=null?value:inner;
  const pick=val=>{setInner(val);onChange&&onChange(val);};
  const onKey=e=>{const i=opts.findIndex(o=>o.value===v);const d=e.key==='ArrowRight'?1:e.key==='ArrowLeft'?-1:0;if(!d)return;e.preventDefault();const n=opts[(i+d+opts.length)%opts.length];pick(n.value);const b=e.currentTarget.querySelectorAll('[role=radio]')[(i+d+opts.length)%opts.length];b&&b.focus();};
  return <div role="radiogroup" className={cx('gl-seg',block&&'gl-seg--block',className)} aria-disabled={disabled||undefined} onKeyDown={onKey} {...rest}>
    {opts.map(o=><button key={o.value} type="button" role="radio" aria-checked={o.value===v} tabIndex={o.value===v?0:-1} disabled={disabled||o.disabled} title={o.title} className="gl-seg__item" onClick={()=>pick(o.value)}>{o.label}</button>)}
  </div>;
}
