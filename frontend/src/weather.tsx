import { Visualization } from './visualization'
import { useEffect, useMemo, useState } from 'react'
import { useTranslation } from 'react-i18next'
import { AlertTriangle, CloudSun } from 'lucide-react'
import { request, type WeatherForecast } from './api'

type Feed<T> = {status:'available'|'stale'|'unavailable';items:T[];sources:{attribution:string;dataset:string;license:string;retrieved_at:string;stale:boolean}[];message?:string}
type Warning = {type:string;issued_at?:string|null;valid_from?:string|null;valid_to?:string|null;heading?:string;text?:string;instruction?:string;heading_bm?:string;text_bm?:string;instruction_bm?:string;source:string}
const fallbackAreas=[
 {area:'Alor Setar',latitude:6.1248,longitude:100.3678},{area:'George Town',latitude:5.4141,longitude:100.3288},
 {area:'Johor Bahru',latitude:1.4927,longitude:103.7414},{area:'Kota Bharu',latitude:6.1254,longitude:102.2381},
 {area:'Kota Kinabalu',latitude:5.9804,longitude:116.0735},{area:'Kuala Lumpur',latitude:3.139,longitude:101.6869},
 {area:'Kuala Terengganu',latitude:5.3302,longitude:103.1408},{area:'Kuantan',latitude:3.8077,longitude:103.326},
 {area:'Kuching',latitude:1.5533,longitude:110.3592},{area:'Malacca City',latitude:2.1896,longitude:102.2501},
 {area:'Seremban',latitude:2.7258,longitude:101.9424},{area:'Shah Alam',latitude:3.0738,longitude:101.5183}
]
function weatherDescription(code:number){
 if(code<0)return 'Weather conditions unavailable'
 if(code===0)return 'Clear sky'
 if(code<=3)return 'Partly cloudy to overcast'
 if(code===45||code===48)return 'Fog'
 if(code<=57)return 'Drizzle'
 if(code<=67)return 'Rain'
 if(code<=77)return 'Snow'
 if(code<=82)return 'Rain showers'
 if(code<=86)return 'Snow showers'
 if(code>=95)return 'Thunderstorm'
 return 'Weather conditions unavailable'
}
async function secondaryForecast():Promise<Feed<WeatherForecast>>{
 const query=new URLSearchParams({latitude:fallbackAreas.map(item=>item.latitude).join(','),longitude:fallbackAreas.map(item=>item.longitude).join(','),daily:'weather_code,temperature_2m_max,temperature_2m_min,precipitation_probability_max',timezone:'Asia/Kuala_Lumpur',forecast_days:'7'})
 const response=await fetch(`https://api.open-meteo.com/v1/forecast?${query}`,{signal:AbortSignal.timeout(10000),cache:'no-store'})
 if(!response.ok)throw new Error('Secondary forecast unavailable')
 const payload=await response.json() as Record<string,unknown>|Record<string,unknown>[]
 const results=Array.isArray(payload)?payload:[payload]
 if(results.length!==fallbackAreas.length)throw new Error('Secondary forecast response did not match requested locations')
 const items=results.flatMap((result,index)=>{
  const daily=result.daily as Record<string,unknown>|undefined
  const dates=daily?.time, codes=daily?.weather_code, highs=daily?.temperature_2m_max, lows=daily?.temperature_2m_min, rain=daily?.precipitation_probability_max
  if(!Array.isArray(dates)||!Array.isArray(codes))return []
  return dates.flatMap((date,day)=>{
   if(typeof date!=='string')return []
   const code=typeof codes[day]==='number'?codes[day] as number:-1
   const probability=Array.isArray(rain)&&typeof rain[day]==='number'?`, ${rain[day]}% precipitation probability`:''
   return [{area:fallbackAreas[index].area,date,summary:`${weatherDescription(code)}${probability}`,
    min_temp_c:Array.isArray(lows)&&typeof lows[day]==='number'?lows[day] as number:null,
    max_temp_c:Array.isArray(highs)&&typeof highs[day]==='number'?highs[day] as number:null,source:'Open-Meteo'}]
  })
 })
 if(!items.length)throw new Error('Secondary forecast returned no daily data')
 const retrieved_at=new Date().toISOString()
 return {status:'available',items,sources:[{attribution:'Forecast by Open-Meteo.com; approximate city-center model output, not an official MET Malaysia forecast or warning.',dataset:'Secondary Malaysian city forecast',license:'CC BY 4.0',retrieved_at,stale:false}]}
}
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
  void request<Feed<WeatherForecast>>('/api/weather/forecast',{signal:controller.signal}).then(async primary=>{
   if(primary.status!=='unavailable'&&primary.items.length){setForecasts(primary);return}
   try{setForecasts(await secondaryForecast())}catch{setForecastFailed(true)}
  }).catch(async()=>{
   try{setForecasts(await secondaryForecast())}catch{setForecastFailed(true)}
  })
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
 return <details id="weather-guard" className="weather-guard panel stack">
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
   {warningUnavailable?<><p role="status">{t('weatherUnavailable')}</p><a className="weather-guard-fallback-link" href="https://www.met.gov.my/en/" target="_blank" rel="noreferrer">{t('weatherFallbackLink')}</a></>:warnings?.items.length?warnings.items.map((item,index)=>{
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
