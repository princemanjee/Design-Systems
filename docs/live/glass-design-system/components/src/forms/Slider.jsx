import React from 'react';
const cx=(...a)=>a.filter(Boolean).join(' ');
export function Slider({min=0,max=100,value,defaultValue,onChange,hue,className,style,...rest}){
  const [inner,setInner]=React.useState(defaultValue!=null?defaultValue:(min+max)/2);
  const v=value!=null?value:inner;
  const pct=((v-min)/(max-min))*100+'%';
  return <input type="range" min={min} max={max} value={v} className={cx('gl-slider',hue&&'gl-slider--hue',className)} style={{'--pct':pct,...style}} onChange={e=>{setInner(Number(e.target.value));onChange&&onChange(e);}} {...rest}/>;
}
