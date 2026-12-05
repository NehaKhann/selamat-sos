import { Component, lazy, Suspense, useCallback, useEffect, useRef, useState, type ReactNode } from 'react'
import { useTranslation } from 'react-i18next'
const Scene=lazy(()=>import('./scene'))
class Boundary extends Component<{children:ReactNode;fail:()=>void},{failed:boolean}>{
 state={failed:false}
 static getDerivedStateFromError(){return {failed:true}}
 componentDidCatch(){this.props.fail()}
 render(){return this.state.failed?null:this.props.children}
}
export function Visualization({weather}:{weather?:string}){
 const {t}=useTranslation()
 const [enabled,setEnabled]=useState(false)
 const [failed,setFailed]=useState(false)
 const [depth,setDepth]=useState(.5)
 const [quality,setQuality]=useState(1)
 const [reset,setReset]=useState(0)
 const fail=useCallback(()=>{setFailed(true);setEnabled(false)},[])
 const host=useRef<HTMLDivElement>(null)
 useEffect(()=>{
  const element=host.current
  element?.addEventListener('webglcontextlost',fail,true)
  return ()=>element?.removeEventListener('webglcontextlost',fail,true)
 },[enabled,fail])
 if(sessionStorage.getItem('survival')==='1'||import.meta.env.VITE_ENABLE_3D==='false')return null
 return <section className="panel stack"><strong>{t(weather?'wxScene':'illustration')}</strong>
 <button type="button" className="button secondary" aria-pressed={enabled} onClick={()=>{setFailed(false);setEnabled(!enabled)}}>{enabled?t('flatView'):t('spatialView')}</button>
 {failed&&<p role="status">{t('sceneFailed')}</p>}
 {enabled&&<><div ref={host} style={{height:'clamp(230px,42vh,460px)',background:'#c9e5eb'}}><Boundary fail={fail}><Suspense fallback={<p>{t('weatherLoading')}</p>}><Scene key={reset} depth={depth} quality={quality} weather={weather} fail={fail}/></Suspense></Boundary></div>
 {!weather&&<><label>{t('waterHeight')} · {depth.toFixed(1)} m<input type="range" min="0" max="3" step=".1" value={depth} onChange={e=>setDepth(Number(e.target.value))}/></label><div className="actions">{[0,.3,.5,1,1.5,2,3].map(n=><button className="button secondary" key={n} onClick={()=>setDepth(n)}>{n} m</button>)}</div></>}
 <div className="actions"><button className="button secondary" onClick={()=>setReset(n=>n+1)}>{t('resetView')}</button><label>{t('quality')} <select value={quality} onChange={e=>setQuality(Number(e.target.value))}>{[.75,1,1.5].map(n=><option key={n} value={n}>{n}×</option>)}</select></label></div></>}
 </section>
}
