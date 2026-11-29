import React from 'react';
const cx=(...a)=>a.filter(Boolean).join(' ');
export function Tabs({items,value,defaultValue,onChange,className,...rest}){
  const [inner,setInner]=React.useState(defaultValue!=null?defaultValue:items[0]&&items[0].id);
  const v=value!=null?value:inner;
  const active=items.find(i=>i.id===v);
  return <div className={cx('gl-tabs',className)} {...rest}>
    <div role="tablist" className="gl-tabs__list">
      {items.map(i=><button key={i.id} type="button" role="tab" aria-selected={i.id===v} disabled={i.disabled} className="gl-tab" onClick={()=>{setInner(i.id);onChange&&onChange(i.id);}}>{i.label}</button>)}
    </div>
    {active&&active.content!=null&&<div role="tabpanel">{active.content}</div>}
  </div>;
}
