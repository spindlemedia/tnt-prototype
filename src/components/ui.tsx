import { ReactNode } from 'react'

export function H1({children}:{children:ReactNode}){
  return <h1 style={{margin:'8px 0 16px 0'}}>{children}</h1>
}
export function H2({children}:{children:ReactNode}){
  return <h2 style={{margin:'6px 0 12px 0', fontSize:22}}>{children}</h2>
}

export function Row({children}:{children:ReactNode}){
  return <div style={{display:'grid', gridTemplateColumns:'1fr 1fr', gap:24}}>{children}</div>
}

export function Card({title, children}:{title?:string, children:ReactNode}){
  return (
    <div className="subcard">
      {title && <div className="subcard-title">{title}</div>}
      <div className="subcard-body">{children}</div>
    </div>
  )
}

export function Field({label, placeholder}:{label:string, placeholder?:string}){
  return (
    <label className="field">
      <div className="field-label">{label}</div>
      <input className="input" placeholder={placeholder || ''}/>
    </label>
  )
}
