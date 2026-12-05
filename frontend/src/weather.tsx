import { Visualization } from './visualization'
import { useEffect, useMemo, useState } from 'react'
import { useTranslation } from 'react-i18next'
import { AlertTriangle, CloudSun } from 'lucide-react'
import { request, type WeatherForecast } from './api'

type Feed<T> = {status:'available'|'stale'|'unavailable';items:T[];sources:{attribution:string;dataset:string;license:string;retrieved_at:string;stale:boolean}[];message?:string}
type Warning = {type:string;issued_at?:string|null;valid_from?:string|null;valid_to?:string|null;heading?:string;text?:string;instruction?:string;heading_bm?:string;text_bm?:string;instruction_bm?:string;source:string}
const savedArea=()=>{try{return localStorage.getItem('sos-weather-area')||''}catch{return ''}}

export function WeatherGuard(){
 const {t,i18n}=useTranslation()
 const [forecasts,setForecasts]=useState<Feed<WeatherForecast>>()
 const [warnings,setWarnings]=useState<Feed<Warning>>()
 const [forecastFailed,setForecastFailed]=useState(false)
 const [warningsFailed,setWarningsFailed]=useState(false)
 const [area,setArea]=useState(savedArea)
 const chooseArea=(value:string)=>{setArea(value);try{localStorage.setItem('sos-weather-area',value)}catch{/* Selection still works for this visit. */}}
 useEffect(()=>{
  const controller=new AbortController()
  void request<Feed<WeatherForecast>>('/api/weather/forecast',{signal:controller.signal}).then(setForecasts).catch(()=>setForecastFailed(true))
  void request<Feed<Warning>>('/api/weather/warnings',{signal:controller.signal}).then(setWarnings).catch(()=>setWarningsFailed(true))
  return()=>controller.abort()
 },[])
 const areas=useMemo(()=>[...new Set((forecasts?.items||[]).map(item=>item.area).filter((value):value is string=>!!value))].sort(),[forecasts])
 useEffect(()=>{if(!area||!areas.includes(area)){const first=areas.at(0);if(first)setArea(first)}},[areas,area])
 const selected=(forecasts?.items||[]).filter(item=>item.area===area)
 const locale=i18n.resolvedLanguage
 const officialBm=locale==='ms'
 const forecastUnavailable=forecastFailed||forecasts?.status==='unavailable'
 const warningUnavailable=warningsFailed||warnings?.status==='unavailable'
 const fresh=(feed?:Feed<unknown>)=>feed?.sources[0]
 const forecastSource=fresh(forecasts);const warningSource=fresh(warnings)
 const formatTime=(value?:string|null)=>value?new Date(value).toLocaleString(locale==='ms'?'ms-MY':'en-MY',{timeZone:'Asia/Kuala_Lumpur'}):t('weatherNotProvided')
 return <details className="weather-guard panel stack">
  <summary><span className="weather-guard-icon"><CloudSun size={19} aria-hidden="true"/></span><span><strong>{t('weatherTitle')}</strong><small>{t('weatherIntro')}</small></span></summary>
  <div className="weather-guard-section">
   <div className="split"><h3>{t('weatherForecast')}</h3>{forecastSource&&<small>{t(forecastSource.stale?'weatherStale':'weatherUpdated',{time:new Date(forecastSource.retrieved_at).toLocaleString(locale==='ms'?'ms-MY':'en-MY',{timeZone:'Asia/Kuala_Lumpur'})})}</small>}</div>
   {areas.length>0&&<label>{t('weatherArea')}<select value={area} onChange={event=>chooseArea(event.target.value)}>{areas.map(name=><option key={name}>{name}</option>)}</select></label>}
   {forecastUnavailable?<p role="status">{t('weatherUnavailable')}</p>:selected.length?<><div className="weather-guard-forecast">{selected.slice(0,7).map((item,index)=><article key={`${item.date}-${index}`}><strong>{item.date}</strong><span>{item.summary||[item.morning,item.afternoon,item.night].filter(Boolean).join(' · ')||t('weatherNoForecast')}</span>{item.min_temp_c!=null&&item.max_temp_c!=null&&<small>{item.min_temp_c}–{item.max_temp_c} °C</small>}</article>)}</div>{locale!=='ms'&&<small>{t('weatherForecastMalay')}</small>}</>:<p role="status">{forecasts?t('weatherNoForecast'):t('weatherLoading')}</p>}
   {selected[0]?.summary && /^(tiada hujan$|hujan(?: |$)|ribut petir(?: |$))/i.test(selected[0].summary)&&<Visualization weather={/^tiada/i.test(selected[0].summary)?'dry':/^ribut/i.test(selected[0].summary)?'storm':'rain'}/>}
   {forecastSource&&<small>{forecastSource.attribution} {forecastSource.dataset} · {forecastSource.license}</small>}
  </div>
  <div className="weather-guard-section">
   <h3><AlertTriangle size={17} aria-hidden="true"/>{t('weatherWarnings')}</h3>
   {warningUnavailable?<p role="status">{t('weatherUnavailable')}</p>:warnings?.items.length?warnings.items.map((item,index)=>{
    const sourceMalay=officialBm&&!!(item.heading_bm||item.text_bm||item.instruction_bm)
    const body=sourceMalay?(item.text_bm||item.text):(item.text||item.text_bm)
    const instruction=sourceMalay?(item.instruction_bm||item.instruction):(item.instruction||item.instruction_bm)
    return <article className="weather-guard-warning" key={`${item.source}-${item.issued_at}-${index}`}><strong>{sourceMalay?(item.heading_bm||item.heading||item.type):(item.heading||item.type)}</strong><small>{t(sourceMalay?'weatherOfficialMalay':'weatherOriginalEnglish')}</small>{body&&<p>{body}</p>}{instruction&&<p>{instruction}</p>}<small>{t('weatherIssued')}: {formatTime(item.issued_at)} · {t('weatherValidFrom')}: {formatTime(item.valid_from)} · {t('weatherValidTo')}: {formatTime(item.valid_to)}</small><small>{t('weatherWarningNoMatch')} · {item.source}</small></article>
   }):warnings?<p role="status">{warnings.status==='stale'?t('weatherWarningStaleEmpty'):t('weatherWarningEmpty')}</p>:<p role="status">{t('weatherLoading')}</p>}
   {warningSource&&<small>{warningSource.attribution} {warningSource.dataset} · {warningSource.license}</small>}
   <p className="muted">{t('weatherSafetyNote')}</p>
  </div>
 </details>
}
