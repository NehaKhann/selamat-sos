import { useEffect, useState, type ReactNode } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { useTranslation } from 'react-i18next'
import { Moon, Phone, ShieldAlert, Sun } from 'lucide-react'
import { accuracyLabel, type Case, type Report } from './api'

export function Call999(){const {t}=useTranslation();return <a className="button emergency" href="tel:999"><Phone size={19} aria-hidden="true"/>{t('call')}</a>}
export function Notice(){const {t}=useTranslation();return <aside className="notice"><ShieldAlert aria-hidden="true"/><p>{t('disclaimer')}</p></aside>}
export function Layout({children}:{children:ReactNode}){
 const {t,i18n}=useTranslation()
 const route=useLocation()
 const [dark,setDark]=useState(()=>{
  try{const saved=localStorage.getItem('sos-theme');if(saved==='dark'||saved==='light')return saved==='dark'}catch{/* Use system preference when storage is unavailable. */}
  return window.matchMedia?.('(prefers-color-scheme: dark)').matches||false
 })
 useEffect(()=>{document.documentElement.dataset.theme=dark?'dark':'light';try{localStorage.setItem('sos-theme',dark?'dark':'light')}catch{/* Theme still works for this visit. */}},[dark])
 useEffect(()=>{if(route.hash==='#weather-guard'){const weather=document.getElementById('weather-guard');if(weather instanceof HTMLDetailsElement)weather.open=true;weather?.scrollIntoView({behavior:'smooth',block:'start'})}},[route])
 return <><a className="skip" href="#main">Skip to content</a><header className="top"><div className="wrap nav">
  <Link className="brand" to="/" aria-label="SELAMAT SOS home"><img src="/selamat-wordmark.png" alt="SELAMAT SOS logo with flood scene and four language labels"/></Link>
  <nav aria-label="Product"><Link to="/">Get help</Link><Link to="/demo">Demo</Link><Link to="/#weather-guard">Weather forecast</Link><Link to="/flood-model">Flood model</Link><Link to="/dispatch/login">Responder</Link></nav>
  <button type="button" className="button secondary theme-toggle" aria-label={dark?t('light'):t('dark')} aria-pressed={dark} onClick={()=>setDark(value=>!value)}>{dark?<Sun size={18} aria-hidden="true"/>:<Moon size={18} aria-hidden="true"/>}<span>{dark?t('light'):t('dark')}</span></button>
  <select className="language" aria-label={t('language')} value={i18n.resolvedLanguage||'en'} onChange={e=>void i18n.changeLanguage(e.target.value)}>
   <option value="en">English</option><option value="ms">Bahasa Melayu</option><option value="zh">简体中文</option><option value="ta">தமிழ்</option>
  </select></div></header><main id="main" className="wrap">{children}</main><footer className="wrap footer"><span>SELAMAT SOS · Malaysia AI Hackathon 2026 prototype</span><Call999/></footer></>
}
export function Location({report}:{report:Report}){
 const {t}=useTranslation()
 if(report.latitude==null||report.longitude==null)return <p>{report.manual_location||t('unknown')}</p>
 const coordinates=`${report.latitude.toFixed(5)}, ${report.longitude.toFixed(5)}`
 const latitudeSpan=Math.max(0.006,((report.accuracy_m||100)/111320)*2.5)
 const longitudeSpan=latitudeSpan/Math.max(0.2,Math.cos(report.latitude*Math.PI/180))
 const mapParams=new URLSearchParams({bbox:`${report.longitude-longitudeSpan},${report.latitude-latitudeSpan},${report.longitude+longitudeSpan},${report.latitude+latitudeSpan}`,layer:'mapnik',marker:`${report.latitude},${report.longitude}`})
 return <div><p>{t(report.location_source==='fictional'?'gpsFictional':'gpsCaptured')} · {coordinates}</p><p className="muted">{t('accuracy')} {accuracyLabel(report.accuracy_m)} {report.location_timestamp&&` · ${t('captured')} ${new Date(report.location_timestamp).toLocaleString()}`}</p>
 <div className="location-map-preview"><iframe title={`OpenStreetMap showing reported location ${coordinates}`} src={`https://www.openstreetmap.org/export/embed.html?${mapParams.toString()}`} loading="lazy" referrerPolicy="no-referrer"/></div>
 <div className="actions"><a className="button secondary" target="_blank" rel="noreferrer" href={`https://www.google.com/maps?q=${encodeURIComponent(coordinates)}`}>{t('map')}</a>
 <a className="button secondary" target="_blank" rel="noreferrer" href={`https://www.openstreetmap.org/?mlat=${report.latitude}&mlon=${report.longitude}#map=16/${report.latitude}/${report.longitude}`}>OpenStreetMap</a><button type="button" className="button secondary" onClick={()=>void navigator.clipboard?.writeText(coordinates).catch(()=>{})}>{t('coords')}</button></div></div>
}
export function attentionLabel(level?:string){
 return ({red:'Urgent human review',orange:'Priority review suggested',green:'Standard review',unknown:'Insufficient information'} as Record<string,string>)[level||'unknown']||'Insufficient information'
}
const languageNames:Record<string,string>={en:'English',ms:'Bahasa Melayu',zh:'Mandarin',ta:'Tamil'}
export const languageLabel=(code?:string)=>code ? languageNames[code]||code : 'Unknown'

export function Intelligence({record}:{record:Case}){
 const {t}=useTranslation()
 const data=record.intelligence
 const modeLabels:Record<string,string>={mock:'Mock · fictional exercise',fallback:'Deterministic fallback · no translation',live:'Live Groq · human review required',live_failed:'Live Groq unavailable · local attention rules only',analysis_failed:'Analysis failed'}
 const report=record.report
 const unknown=t('unknown')
 function sourced(reported: number|string|boolean|null|undefined, extracted: number|string|boolean|null|undefined, unit=''){
  const value=reported??extracted
  if(value==null)return unknown
  const label=typeof value==='boolean'?t(value?'yes':'no'):String(value)+unit
  return label+(reported!=null?' · caller supplied':' · extracted')
 }
 const fields=[
  ['Source language',data?.source_language?languageLabel(data.source_language)+' · extracted':report.language?languageLabel(report.language)+' · caller selection':unknown],
  ['Category',sourced(report.category,data?.emergency_type)],
  ['People affected',sourced(report.people_count,data?.people_count)],
  ['People trapped',sourced(null,data?.trapped_count)],
  ['Entrapment',sourced(null,data?.entrapment)],
  ['Injuries',sourced(report.injured,data?.injuries)],
  ['Battery',sourced(report.battery_pct,data?.battery_pct,'%')],
  ['Connectivity',sourced(report.network==='unknown'?null:report.network,data?.connectivity)],
  ['Children',sourced(report.children,data?.children)],
  ['Elderly people',sourced(report.elderly,data?.elderly)],
  ['Mobility constraints',sourced(report.mobility_limitations,data?.mobility_constraints)],
 ]
 return <section className="panel"><div className="split"><h2>Emergency Information Extraction Engine (EIEE)</h2><span className="tag">{data ? modeLabels[data.mode] ?? t('failed') : t('processing')}</span></div>
 <p className="muted">{t('unverified')}</p>
 {data?.warning&&<p role="status">{data.warning}</p>}
 <div className="columns"><div><h3>English summary</h3><p>{data?.summary_en||'Unavailable'}</p></div><div lang="ms"><h3>Ringkasan Bahasa Melayu</h3><p>{data?.summary_ms||'Tidak tersedia'}</p></div></div>
 {data?.translated_en&&<details><summary>Read translations</summary><p>{data.translated_en}</p><p lang="ms">{data.translated_ms}</p></details>}
 <p className={'urgency '+(data?.final_urgency||'unknown')}><strong>{attentionLabel(data?.final_urgency)}</strong> · Advisory attention flag</p>
 <p className="muted">A responder interprets this flag. Standard review does not establish safety.</p>
 {data?.final_urgency_reason&&<p>{data.final_urgency_reason}</p>}
 <dl className="critical-fields" aria-label="Critical information">{fields.map(([label,value])=><div key={label}><dt>{label}</dt><dd>{value}</dd></div>)}</dl>
 {data?.emergency_type&&data.emergency_type!=='unknown'&&<p>Extracted category: {data.emergency_type}</p>}
 {data?.situation&&<p>Extracted situation: {data.situation}</p>}
 {data?.hazards?.length ? <p>Extracted hazards: {data.hazards.join(', ')}</p> : null}
 {data?.location_clues?.length ? <p>Unverified location clues: {data.location_clues.join(', ')}</p> : null}
 {data?.missing_information?.length ? <p>Missing information: {data.missing_information.join(', ')}</p> : null}
 {data?.ai_urgency&&<details><summary>Model attention level before rules</summary>{attentionLabel(data.ai_urgency)}</details>}
 {data?.communication_constraints?.length ? <p className="muted">Unverified communication constraints: {data.communication_constraints.join(', ')}</p> : null}
 {data?.triggered_rules.map((item,index)=><p className="rule" key={index}>{item.rule} · “{item.excerpt}”</p>)}
 {data?.evidence?.length ? <details><summary>Evidence excerpts</summary>{data.evidence.map((item,index)=><p key={index}>{item.field}: {item.value} · “{item.source_excerpt}”</p>)}</details>:null}
 {data?.model&&<p className="muted">{data.model} · {data.duration_ms} ms</p>}</section>
}
export function usePoll<T>(fetchData:(signal:AbortSignal)=>Promise<T>, interval:number, enabled=true){
 const [data,setData]=useState<T>();const [error,setError]=useState('');const [cycle,setCycle]=useState(0)
 useEffect(()=>{
  if(!enabled)return
  let timer:number|undefined
  const controller=new AbortController()
  async function pull(){
   try{const next=await fetchData(controller.signal);if(!controller.signal.aborted){setData(next);setError('')}}
   catch(e){if(!controller.signal.aborted)setError(e instanceof Error?e.message:'Connection interrupted.')}
   if(!controller.signal.aborted)timer=window.setTimeout(pull,interval)
  }
  void pull()
  return()=>{controller.abort();window.clearTimeout(timer)}
 },[fetchData,interval,enabled,cycle])
 return {data,error,refresh:()=>setCycle(value=>value+1),setData}
}
export function emergencyMessage(report:Report, analysis?:Case['intelligence']){
 const location=report.latitude==null?report.manual_location:`${report.latitude}, ${report.longitude} https://maps.google.com/?q=${report.latitude},${report.longitude}`
 return ['SELAMAT SOS · prototype draft',report.category,report.text,location,
  report.people_count==null?'':`${report.people_count} people (reported)`, report.battery_pct==null?'':`Battery ${report.battery_pct}% (reported)`,
  analysis?.summary_en?`Unverified EN: ${analysis.summary_en}`:'', analysis?.summary_ms?`Unverified BM: ${analysis.summary_ms}`:''].filter(Boolean).join('\n')
}
export function Share({report,analysis}:{report:Report;analysis?:Case['intelligence']}){
 const {t}=useTranslation();const [feedback,setFeedback]=useState('');const message=emergencyMessage(report,analysis)
 return <div className="actions"><button className="button secondary" onClick={async()=>{try{await navigator.clipboard.writeText(message);setFeedback(t('copied'))}catch{setFeedback(t('copyError'))}}}>{t('copy')}</button>
 {navigator.share&&<button className="button secondary" onClick={()=>void navigator.share({text:message}).catch(()=>setFeedback(t('shareClosed')))}>{t('share')}</button>}
 <a className="button secondary" href={`sms:?body=${encodeURIComponent(message)}`}>{t('sms')}</a>
 <span role="status">{feedback}</span><details className="full"><summary>{t('manualCopy')}</summary><textarea readOnly rows={5} value={message} aria-label={t('manualCopy')}/><p className="muted">{t('smsNotice')}</p></details></div>
}
