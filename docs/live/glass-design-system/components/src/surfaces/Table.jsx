import React from 'react';
const cx=(...a)=>a.filter(Boolean).join(' ');
export function Table({columns,rows,rowKey='id',selectedKey,onRowClick,className,...rest}){
  return <div className={cx('gl-table-wrap',className)} {...rest}><table className={cx('gl-table',onRowClick&&'gl-table--interactive')}>
    <thead><tr>{columns.map(c=><th key={c.key} className={c.align==='right'?'gl-num':undefined}>{c.label}</th>)}</tr></thead>
    <tbody>{rows.map((r,i)=>{const k=r[rowKey]!=null?r[rowKey]:i;return <tr key={k} aria-selected={selectedKey!=null&&selectedKey===k||undefined} tabIndex={onRowClick?0:undefined} onClick={onRowClick?()=>onRowClick(r):undefined} onKeyDown={onRowClick?e=>{if(e.key==='Enter')onRowClick(r);}:undefined}>
      {columns.map(c=><td key={c.key} className={c.align==='right'?'gl-num':undefined}>{c.render?c.render(r):r[c.key]}</td>)}
    </tr>;})}</tbody>
  </table></div>;
}
