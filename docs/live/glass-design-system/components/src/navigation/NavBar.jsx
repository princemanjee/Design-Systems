import React from 'react';
const cx=(...a)=>a.filter(Boolean).join(' ');
export function NavBar({brand,links=[],actions,onNavigate,className,...rest}){
  return <nav className={cx('gl-nav',className)} {...rest}>
    {brand&&<span className="gl-nav__brand">{brand}</span>}
    <div className="gl-nav__links">
      {links.map(l=><a key={l.id||l.label} href={l.href||'#'} className="gl-nav__link" aria-current={l.active?'page':undefined} aria-disabled={l.disabled||undefined} onClick={e=>{if(onNavigate){e.preventDefault();onNavigate(l);}}}>{l.label}</a>)}
    </div>
    {actions&&<div className="gl-nav__actions">{actions}</div>}
  </nav>;
}
