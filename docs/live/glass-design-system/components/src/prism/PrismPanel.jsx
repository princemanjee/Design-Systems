import React from 'react';
import {SegmentedControl} from '../forms/SegmentedControl.jsx';
import {Slider} from '../forms/Slider.jsx';
import {Button} from '../actions/Button.jsx';

const KEY='glass-prism-state';
const DEFAULTS={mode:'system',mix:'analogous',hue:263,contrast:'aa',chroma:1,swatch:'Royal Default',palette:null};
const MIX={analogous:35,split:150,complement:180};
const SWATCHES=[['Royal Default',.5,.18,263],['Navy Blue',.25,.12,250],['Plum Noir',.38,.16,320],['Cyber Cyan',.72,.2,195],['Cyber Magenta',.62,.3,350],['Acid Lime',.82,.22,130],['Hot Coral',.68,.22,25],['Sage Pastel',.78,.06,150],['Desert Adobe',.62,.08,55],['Forest Moss',.5,.07,142],['Purple & Magenta',.45,.22,320],['Emerald & Gold',.6,.16,117]].map(s=>({name:s[0],l:s[1],c:s[2],h:s[3]}));
const PALETTES=[
  {name:'Royal & Gold',primary:263,accent:90,companion:160,chroma:1.1,chromaAccent:1,lamp:.14,colors:['oklch(.5 .18 263)','oklch(.98 0 0)','oklch(.8 .15 90)','oklch(.28 .1 260)','oklch(.6 .14 160)','oklch(.5 .2 20)']},
  {name:'Charcoal Noir',primary:260,accent:20,companion:260,chroma:.08,chromaAccent:1.15,lamp:.015,colors:['oklch(.15 0 0)','oklch(.3 0 0)','oklch(.55 0 0)','oklch(.75 0 0)','oklch(.5 .2 20)']},
  {name:'Pride',primary:300,accent:30,companion:200,chroma:1.15,chromaAccent:1.15,lamp:.16,colors:['oklch(.62 .22 25)','oklch(.75 .17 60)','oklch(.9 .17 100)','oklch(.65 .18 145)','oklch(.55 .18 260)','oklch(.5 .18 310)','oklch(.8 .1 220)','oklch(.82 .1 350)']},
  {name:'Halloween',primary:55,accent:310,companion:15,chroma:1.05,chromaAccent:.8,lamp:.14,colors:['oklch(.15 0 0)','oklch(.38 .07 55)','oklch(.7 .17 55)','oklch(.32 .12 310)','oklch(.36 .12 15)']},
  {name:'Christmas',primary:150,accent:27,companion:90,chroma:.95,chromaAccent:1.2,lamp:.14,colors:['oklch(.45 .12 150)','oklch(.55 .21 27)','oklch(.98 0 0)','oklch(.8 .14 90)']},
  {name:'Patriotic',primary:262,accent:27,companion:250,chroma:1.1,chromaAccent:1.25,lamp:.14,colors:['oklch(.55 .22 27)','oklch(.98 0 0)','oklch(.5 .18 262)','oklch(.28 .1 262)']},
  {name:'Lavender Spring',primary:300,accent:150,companion:350,chroma:.6,chromaAccent:.6,lamp:.12,colors:['oklch(.86 .06 300)','oklch(.9 .07 150)','oklch(.9 .06 350)','oklch(.93 .07 95)']}
];
function compute(s){
  const attrs={'data-mode':s.mode==='system'?null:s.mode,'data-contrast':s.contrast==='aaa'?'aaa':null};
  const p=s.palette&&PALETTES.find(x=>x.name===s.palette);
  const vars=p?{'--hue':String(p.primary),'--accent-shift':'35','--chroma':String(p.chroma),'--palette-hue-primary':String(p.primary),'--palette-hue-accent':String(p.accent),'--palette-hue-companion':String(p.companion),'--palette-chroma-accent':String(p.chromaAccent),'--palette-lamp-chroma':String(p.lamp)}
    :{'--hue':String(s.hue),'--accent-shift':String(MIX[s.mix]),'--chroma':String(s.chroma)};
  return {attrs,vars};
}
function apply(s,root){
  root=root||document.documentElement;const a=compute(s);
  ['--palette-hue-primary','--palette-hue-accent','--palette-hue-companion','--palette-chroma-accent','--palette-lamp-chroma'].forEach(v=>root.style.removeProperty(v));
  Object.keys(a.attrs).forEach(k=>a.attrs[k]==null?root.removeAttribute(k):root.setAttribute(k,a.attrs[k]));
  Object.keys(a.vars).forEach(k=>root.style.setProperty(k,a.vars[k]));
  return a;
}
function load(){try{const s=JSON.parse(localStorage.getItem(KEY)||'null');return s?{...DEFAULTS,...s}:{...DEFAULTS};}catch(e){return {...DEFAULTS};}}
function save(s){try{const {applied,...rest}=s;localStorage.setItem(KEY,JSON.stringify({...rest,applied:compute(s)}));}catch(e){}}
/** Theme engine: PrismTheme.apply(state), .load(), .save(state), .defaults, .swatches, .palettes */
export const PrismTheme={key:KEY,defaults:DEFAULTS,swatches:SWATCHES,palettes:PALETTES,compute,apply,load,save};

export function PrismPanel({subtitle='Glass',defaultOpen=false}){
  const [open,setOpen]=React.useState(defaultOpen);
  const [s,setS]=React.useState(load);
  const [drag,setDrag]=React.useState(null);
  const wrap=React.useRef(null);
  React.useEffect(()=>{apply(s);save(s);},[s]);
  React.useEffect(()=>{
    if(!open)return;
    const k=e=>{if(e.key==='Escape')setOpen(false);};
    const c=e=>{if(wrap.current&&!wrap.current.contains(e.target))setOpen(false);};
    document.addEventListener('keydown',k);document.addEventListener('mousedown',c);
    return()=>{document.removeEventListener('keydown',k);document.removeEventListener('mousedown',c);};
  },[open]);
  const set=patch=>setS(p=>({...p,...patch}));
  const commit=()=>{if(drag!=null){set({hue:drag});setDrag(null);}};
  const locked=!!s.palette;
  const hue=drag!=null?drag:s.hue;
  return <div ref={wrap}>
    {open&&<div className="gl-prism" role="dialog" aria-label="Prism control panel">
      <div className="gl-prism__head"><h2 className="gl-prism__title">Prism</h2><span className="gl-prism__sub">{subtitle}</span></div>
      <div className="gl-prism__sec"><span className="gl-prism__label">Mode</span>
        <SegmentedControl block aria-label="Mode" value={s.mode} onChange={v=>set({mode:v})} options={[{value:'light',label:'Light'},{value:'dark',label:'Dark'},{value:'hybrid',label:'Hybrid'},{value:'system',label:'System'}]}/></div>
      <div className="gl-prism__sec" aria-disabled={locked||undefined}><span className="gl-prism__label">Mixing model</span>
        <SegmentedControl block aria-label="Mixing model" disabled={locked} value={s.mix} onChange={v=>set({mix:v})} options={[{value:'analogous',label:'Analogous',title:'Accent = hue + 35°'},{value:'split',label:'Split-comp',title:'Accent = hue + 150°'},{value:'complement',label:'Complement',title:'Accent = hue + 180°'}]}/></div>
      <div className="gl-prism__sec" aria-disabled={locked||undefined}><span className="gl-prism__label"><span>Hue</span><span className="gl-prism__readout">{hue}°</span></span>
        <Slider hue aria-label="Hue" min={0} max={360} step={1} disabled={locked} value={hue} onChange={e=>setDrag(Number(e.target.value))} onPointerUp={commit} onKeyUp={commit} onBlur={commit}/></div>
      <div className="gl-prism__sec"><span className="gl-prism__label">Contrast</span>
        <SegmentedControl block aria-label="Contrast" value={s.contrast} onChange={v=>set({contrast:v})} options={[{value:'aa',label:'AA'},{value:'aaa',label:'AAA'}]}/></div>
      <div className="gl-prism__sec"><span className="gl-prism__label">Swatches (hue + mixing model)</span>
        <div className="gl-prism__chips">{SWATCHES.map(w=><button key={w.name} type="button" className="gl-prism__chip" title={w.name} aria-label={w.name} aria-pressed={!s.palette&&s.swatch===w.name} style={{background:'oklch('+w.l+' '+w.c+' '+w.h+')'}} onClick={()=>set({hue:w.h,chroma:+(w.c/.18).toFixed(3),swatch:w.name,palette:null})}></button>)}</div></div>
      <div className="gl-prism__sec"><span className="gl-prism__label">Palettes (fixed schemes)</span>
        <div className="gl-prism__chips">{PALETTES.map(p=><button key={p.name} type="button" className="gl-prism__chip" title={p.name} aria-label={p.name} aria-pressed={s.palette===p.name} style={{background:'linear-gradient(135deg,'+p.colors.join(',')+')'}} onClick={()=>set({palette:p.name,swatch:null})}></button>)}</div></div>
      <div className="gl-prism__foot"><Button block onClick={()=>{setDrag(null);setS({...DEFAULTS});}}>Reset to defaults</Button></div>
    </div>}
    <button type="button" className="gl-prism-trigger" aria-label="Open Prism control panel" aria-expanded={open} onClick={()=>setOpen(o=>!o)}>
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round" strokeLinecap="round" aria-hidden="true"><path d="M12 3.5 21.5 20h-19Z"/><path d="M9.6 12.5h4.8"/><path d="M7.4 16.3h9.2" opacity=".45"/></svg>
    </button>
  </div>;
}
