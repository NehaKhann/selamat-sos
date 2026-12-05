import { lazy, Suspense, useCallback, useEffect, useState, type FormEvent } from 'react'
import { Link, Navigate, useNavigate } from 'react-router-dom'
import { Activity, AlertTriangle, CloudRain, CloudSun, LogOut, MapPin, RefreshCw, ShieldCheck, Thermometer } from 'lucide-react'
import { ApiError, base, categories, request, type Case, type CasePhoto, type Scenario, type WeatherContext, type WeatherForecast } from './api'
import { attentionLabel, Intelligence, languageLabel, Location, Notice, usePoll } from './shared'
const CaseMap=lazy(()=>import('./map'))
const statuses={received:'Received by demo platform',acknowledged:'Demo dispatcher acknowledged',reviewing:'Demo dispatcher reviewing',dispatched:'Simulated dispatch',resolved:'Demo case resolved'}
const allowed:Record<string,string[]>={received:['acknowledged','reviewing'],acknowledged:['reviewing','dispatched','resolved'],reviewing:['dispatched','resolved'],dispatched:['resolved'],resolved:[]}
const actionLabels:Record<string,string>={acknowledged:'Acknowledge report',reviewing:'Mark as reviewing',dispatched:'Simulate dispatch',resolved:'Resolve demo case'}
type Event={timestamp:string;actor:string;event:string}
const key='selamat-dispatch'

function WeatherCard({item,matched=false}:{item:WeatherForecast;matched?:boolean}){
 const details=[item.morning&&`Morning · ${item.morning}`,item.afternoon&&`Afternoon · ${item.afternoon}`,item.night&&`Night · ${item.night}`].filter(Boolean)
 const temp=item.min_temp_c!=null||item.max_temp_c!=null?`${item.min_temp_c??'—'}°–${item.max_temp_c??'—'}°C`:null
 return <article className="forecast-card" key={`${item.area_id||item.area}-${item.date}`}>
  <div className="forecast-card-heading"><span className="forecast-icon"><CloudRain size={20} aria-hidden="true"/></span><div><strong>{item.area||'Forecast area'}</strong><span className="muted">{item.date||'Forecast period not provided'}{item.summary_when?` · ${item.summary_when}`:''}</span></div></div>
  {(item.summary||details.length>0)&&<p>{item.summary||details.join(' · ')}</p>}
  {item.summary&&details.length>0&&<p className="forecast-periods">{details.join(' · ')}</p>}
  <div className="forecast-meta">{temp&&<span><Thermometer size={15} aria-hidden="true"/>{temp}</span>}<span>{matched?'Matched area':'Area feed · not location matched'}</span></div>
 </article>
}

function WeatherPanel({weather,error}:{weather?:WeatherContext;error:string}){
 if(error)return <section className="weather-panel panel stack" aria-label="Weather intelligence"><p className="weather-state" role="status"><CloudSun aria-hidden="true"/>Weather data temporarily unavailable. Incident review is unaffected.</p></section>
 if(!weather)return <section className="weather-panel panel stack" aria-label="Weather intelligence"><p className="weather-state" role="status"><CloudSun aria-hidden="true"/>Loading official weather context…</p></section>
 const matched=weather.forecast
 const available=weather.area_forecasts||[]
 const shown=matched.length?matched:available.slice(0,4)
 return <section className="weather-panel panel stack" aria-label="Weather intelligence">
  <header className="weather-heading"><div className="weather-title"><span className="weather-mark"><CloudSun size={23} aria-hidden="true"/></span><div><span className="eyebrow">ADVISORY CONTEXT</span><h2>Weather intelligence</h2></div></div><span className="weather-badge">Human review only</span></header>
  <div className="weather-match"><MapPin size={17} aria-hidden="true"/><div><strong>{weather.location_match.area||'Location not matched'}</strong><span>{weather.location_match.explanation}{weather.location_match.accuracy_m!=null?` · Reported accuracy ±${Math.round(weather.location_match.accuracy_m)} m`:''}</span></div></div>
  <div className="weather-summary"><strong>Summary</strong><p>{weather.summary.text}</p>{weather.summary.indicators.length>0&&<div className="weather-indicators">{weather.summary.indicators.map(item=><span className="tag" key={item}>{item.replaceAll('_',' ')}</span>)}</div>}{weather.summary.limitations.length>0&&<ul className="weather-limitations">{weather.summary.limitations.map(item=><li key={item}>{item}</li>)}</ul>}</div>
  <section className="weather-section" aria-label="Forecast"><div className="weather-section-title"><h3><CloudRain size={19} aria-hidden="true"/>Forecast</h3>{matched.length===0&&available.length>0&&<span className="weather-unmatched">Not matched to this incident</span>}</div>
   {shown.length>0?<div className="forecast-grid">{shown.map((item,index)=><WeatherCard item={item} matched={matched.length>0} key={`${item.area_id||item.area}-${item.date}-${index}`}/>)}</div>:<p className="weather-empty">{weather.feed_status?.forecast==='unavailable'?'Weather data temporarily unavailable.':'No forecast area matched; the feed has no coordinates for a reliable location match.'}</p>}
   {!matched.length&&available.length>shown.length&&<details className="forecast-more"><summary>Browse all {available.length} available forecast areas</summary><div className="forecast-grid">{available.slice(shown.length).map((item,index)=><WeatherCard item={item} key={`${item.area_id||item.area}-${item.date}-${index+shown.length}`}/>)}</div></details>}
  </section>
  <section className="weather-section" aria-label="Official warnings"><div className="weather-section-title"><h3><AlertTriangle size={19} aria-hidden="true"/>Official warnings</h3></div>
   {weather.warnings.length?weather.warnings.map((item,index)=><article className="warning-card" key={index}><strong>{item.heading||item.type}</strong><p>{item.text}</p><small>Issued {item.issued_at?new Date(item.issued_at).toLocaleString('en-MY',{timeZone:'Asia/Kuala_Lumpur'}):'not provided'} · Valid from {item.valid_from?new Date(item.valid_from).toLocaleString('en-MY',{timeZone:'Asia/Kuala_Lumpur'}):'not provided'} · Valid to {item.valid_to?new Date(item.valid_to).toLocaleString('en-MY',{timeZone:'Asia/Kuala_Lumpur'}):'not provided'} · {item.source}</small></article>):<p className="weather-empty">{weather.feed_status?.warnings==='unavailable'?'Weather data temporarily unavailable.':weather.feed_status?.warnings==='stale'?'No active warning found in the cached feed; verify current alerts with MET Malaysia.':'No active warning found in the available feed.'}</p>}
  </section>
  <div className="weather-attribution">{weather.sources.map(source=><p key={source.dataset}>{source.attribution} {source.dataset} · {source.license} · Retrieved {new Date(source.retrieved_at).toLocaleString('en-MY',{timeZone:'Asia/Kuala_Lumpur'})}{source.stale?' · STALE CACHED DATA':''}</p>)}</div>
  <p className="weather-emergency">{weather.real_emergency}</p>
 </section>
}

export function Login(){
 const [username,setUsername]=useState('');const [password,setPassword]=useState('');const [pending,setPending]=useState(false);const [error,setError]=useState('')
 const navigate=useNavigate()
 async function login(event:FormEvent){
  event.preventDefault();setPending(true);setError('')
  try{const result=await request<{token:string}>('/api/auth/login',{method:'POST',data:{username,password}})
   sessionStorage.setItem(key,result.token);navigate('/dispatch',{replace:true})
  }catch(e){setError(e instanceof Error?e.message:'Sign-in failed.')}finally{setPending(false)}
 }
 return <div className="narrow stack"><Notice/><div className="panel stack"><ShieldCheck size={30} className="accent"/><h1>Dispatcher sign-in</h1><p className="muted">Authorized simulation workspace. Use the credentials configured on the backend.</p><form className="stack" onSubmit={login}>
  <label>Username<input autoComplete="username" value={username} required onChange={e=>setUsername(e.target.value)}/></label><label>Password<input type="password" autoComplete="current-password" value={password} required onChange={e=>setPassword(e.target.value)}/></label>
  <button className="button primary" disabled={pending}>{pending?'Signing in…':'Sign in to simulation'}</button>{error&&<p role="alert">{error}</p>}
 </form></div></div>
}

export function Dispatcher(){
 const token=sessionStorage.getItem(key)
 return token ? <Desk token={token}/> : <Navigate to="/dispatch/authenticate" replace/>
}
function Desk({token}:{token:string}){
 const navigate=useNavigate()
 const [selected,setSelected]=useState<string>();const [filters,setFilters]=useState({status:'',category:'',urgency:'',language:'',network:''})
 const [scenario,setScenario]=useState('');const [error,setError]=useState('');const [busy,setBusy]=useState(false)
 const [scenarios,setScenarios]=useState<Scenario[]>([])
 const load=useCallback(async(signal:AbortSignal)=>{
  const [rows,metrics,user]=await Promise.all([request<Case[]>('/api/cases',{token,signal}),request<Record<string,number>>('/api/dashboard/summary',{token,signal}),request<{username:string}>('/api/auth/me',{token,signal})])
  return {rows,metrics,user,snapshot:new Date().toLocaleTimeString()}
 },[token])
 const {data,error:networkError,refresh}=usePoll(load,3000)
 useEffect(()=>{void request<Scenario[]>('/api/demo/scenarios').then(setScenarios).catch(()=>setError('Scenario catalog is unavailable.'))},[])
 function logout(){sessionStorage.removeItem(key);navigate('/dispatch/authenticate',{replace:true})}
 const rows=(data?.rows||[]).filter(row=>
  (!filters.status||row.status===filters.status)&&(!filters.category||row.report.category===filters.category)&&
  (!filters.urgency||(row.intelligence?.final_urgency||'unknown')===filters.urgency)&&
  (!filters.language||(row.intelligence?.source_language||row.report.language)===filters.language)&&
  (!filters.network||(row.report.network||'unknown')===filters.network))
 const active=rows.find(row=>row.id===selected)||rows[0]
 async function simulate(){
  setBusy(true);setError('')
  try{const record=await request<Case>('/api/demo/simulate/'+scenario,{token,method:'POST'});setSelected(record.id);refresh()}
  catch(e){setError(e instanceof Error?e.message:'Scenario failed.')}finally{setBusy(false)}
 }
 return <div className="stack"><Notice/><header className="split desk-title"><div><span className="eyebrow"><Activity size={17}/> Simulated responder environment — not connected to real emergency services.</span><h1>SELAMAT SOS — Responder Console</h1><p className="muted">{data?.user.username||'Dispatcher'} · {networkError?'Connection interrupted':data?`Updated ${data.snapshot}`:'Connecting…'}</p></div>
 <div className="actions"><button className="button secondary" onClick={refresh}><RefreshCw size={17}/>Refresh</button><button className="button secondary" onClick={logout}><LogOut size={17}/>Log out</button></div></header>
 {networkError&&<p className="notice" role="alert">{networkError} <Link to="/dispatch/authenticate">Sign in again</Link></p>}
 <section className="metrics" aria-label="Report counts">{Object.entries(data?.metrics||{}).map(([label,value])=><div className="panel" key={label}><p>{label==='high_urgency'?'Urgent human review':label.replaceAll('_',' ')}</p><strong>{value}</strong></div>)}</section>
 <section className="panel split"><div><h2>Scenario simulator</h2><p className="muted">Inject a fictional exercise report into the queue.</p></div><div className="actions">
 <select aria-label="Fictional scenario" value={scenario} onChange={e=>setScenario(e.target.value)}><option value="">Choose scenario</option>{scenarios.map(item=><option key={item.id} value={item.id}>{item.id} · {item.category}</option>)}</select>
 <button className="button primary" disabled={!scenario||busy} onClick={()=>void simulate()}>Run exercise</button></div>{error&&<p role="alert">{error}</p>}</section>
 <div className="desk"><section className="panel stack"><h2>Case queue</h2><div className="filters">
 {Object.entries({status:Object.keys(statuses),category:categories,urgency:['red','orange','green','unknown'],language:['en','ms','zh','ta'],network:['stable','weak','offline','unknown']}).map(([field,options])=><label key={field}>{field==='urgency'?'Attention flag':field}<select value={filters[field as keyof typeof filters]} onChange={e=>setFilters(value=>({...value,[field]:e.target.value}))}><option value="">All</option>{options.map(value=><option key={value} value={value}>{field==='urgency'?attentionLabel(value):value}</option>)}</select></label>)}</div>
 {rows.length?rows.map(row=><button className="case-row" key={row.id} aria-pressed={active?.id===row.id} onClick={()=>setSelected(row.id)}>
 <strong>{row.reference} · {row.report.category}</strong><span>{statuses[row.status as keyof typeof statuses]}</span><span>{attentionLabel(row.intelligence?.final_urgency)} · {languageLabel(row.intelligence?.source_language||row.report.language)} · {row.report.latitude==null?'No GPS':'GPS reported'}</span><span>{new Date(row.created_at).toLocaleTimeString()} · {row.report.battery_pct??row.intelligence?.battery_pct??'—'}% · {row.report.network==='unknown'?row.intelligence?.connectivity||'unknown':row.report.network||'unknown'}</span></button>):<p>{data?'No cases match the current filters.':'Waiting for case data…'}</p>}
 </section>{active&&<CaseDetail key={active.id} record={active} token={token} refresh={refresh}/>}</div></div>
}

function CaseDetail({record,token,refresh}:{record:Case;token:string;refresh:()=>void}){
 const [notes,setNotes]=useState(record.notes||'');const [agency,setAgency]=useState(record.assigned_agency||'Unknown')
 const [error,setError]=useState('');const [busy,setBusy]=useState(false);const [audio,setAudio]=useState('')
 const [weather,setWeather]=useState<WeatherContext>();const [weatherError,setWeatherError]=useState('');const [photos,setPhotos]=useState<CasePhoto[]>([])
 const [photoConsent,setPhotoConsent]=useState(false);const [photoBusy,setPhotoBusy]=useState(false);const [photoError,setPhotoError]=useState('');const [photoUrl,setPhotoUrl]=useState('')
 const getEvents=useCallback((signal:AbortSignal)=>request<Event[]>(`/api/cases/${record.id}/events`,{token,signal}),[record.id,token])
 const timeline=usePoll(getEvents,3000)
 useEffect(()=>()=>{if(audio)URL.revokeObjectURL(audio)},[audio])
 useEffect(()=>{const controller=new AbortController();void request<WeatherContext>(`/api/incidents/${record.id}/weather`,{token,signal:controller.signal}).then(setWeather).catch(()=>setWeatherError('Weather data temporarily unavailable.'))
  void request<CasePhoto[]>(`/api/incidents/${record.id}/photos`,{token,signal:controller.signal}).then(setPhotos).catch(()=>{})
  return()=>controller.abort()
 },[record.id,token])
 useEffect(()=>()=>{if(photoUrl)URL.revokeObjectURL(photoUrl)},[photoUrl])
 async function change(status?:string){
  setBusy(true);setError('')
  try{await request('/api/cases/'+record.id,{token,method:'PATCH',data:{status,notes,agency,revision:record.revision}});refresh();timeline.refresh()}
  catch(e){setError(e instanceof Error?e.message:'Review could not be saved.');if(e instanceof ApiError&&e.status===409)refresh()}finally{setBusy(false)}
 }
 async function recording(){
  try{const response=await fetch(base+'/api/cases/'+record.id+'/audio',{headers:{Authorization:'Bearer '+token},cache:'no-store'})
   if(!response.ok)throw new Error();setAudio(URL.createObjectURL(await response.blob()))
  }catch{setError('Private audio could not be loaded.')}
 }
 async function uploadPhoto(file?:File){
  if(!file||!photoConsent)return
  setPhotoBusy(true);setPhotoError('');const form=new FormData();form.set('photo',file);form.set('consent','true')
  try{await request(`/api/incidents/${record.id}/photos`,{token,method:'POST',data:form});setPhotos(await request<CasePhoto[]>(`/api/incidents/${record.id}/photos`,{token}));setPhotoConsent(false)}
  catch(e){setPhotoError(e instanceof Error?e.message:'Photo upload failed.')}finally{setPhotoBusy(false)}
 }
 async function viewPhoto(id:string){
  try{const response=await fetch(`${base}/api/incidents/${record.id}/photos/${id}`,{headers:{Authorization:'Bearer '+token},cache:'no-store'});if(!response.ok)throw new Error();setPhotoUrl(URL.createObjectURL(await response.blob()))}
  catch{setPhotoError('Private photo could not be loaded.')}
 }
 const data=record.intelligence
 return <div className="stack min"><header className="panel split"><h2>{record.reference}</h2><span className="tag">{statuses[record.status as keyof typeof statuses]}</span></header>
 <Intelligence record={record}/><WeatherPanel weather={weather} error={weatherError}/><section className="panel stack">
 <h3>Original message</h3><p className="original">{record.report.text||'Voice-only report'}</p>
 {record.transcript&&<><h3>Original-language transcript</h3><p className="original">{record.transcript}</p></>}
 {record.has_audio&&(audio?<audio controls src={audio}/>:<button className="button secondary" onClick={()=>void recording()}>Load private audio</button>)}
 <h3>Reported location</h3><Location report={record.report}/>
 <Suspense fallback={<p>Loading map…</p>}><CaseMap record={record}/></Suspense>
 <hr/><h4>Weather and flood photographs</h4><p>Photos are supporting evidence, not verified measurements. Uploading requires consent. The original is stored privately for the configured retention period (24 hours by default); its display copy has EXIF metadata removed.</p>
 <label className="check"><input type="checkbox" checked={photoConsent} onChange={event=>setPhotoConsent(event.target.checked)}/>I consent to attach this photo to this fictional case.</label>
 <label>Choose JPEG, PNG, or WebP (up to 5 MB)<input type="file" accept="image/jpeg,image/png,image/webp" disabled={!photoConsent||photoBusy} onChange={event=>void uploadPhoto(event.target.files?.[0])}/></label>
 {photoError&&<p role="alert">{photoError}</p>}{photos.map(item=><button className="button secondary" key={item.id} onClick={()=>void viewPhoto(item.id)}>View private photo · {new Date(item.uploaded_at).toLocaleString('en-MY',{timeZone:'Asia/Kuala_Lumpur'})} · {item.uploader}</button>)}
 {photoUrl&&<img className="case-photo" src={photoUrl} alt="Unverified supporting weather photograph"/>}
  <p>People: {record.report.people_count??data?.people_count??'Unknown'} · Battery: {record.report.battery_pct??data?.battery_pct??'Unknown'} · Network: {record.report.network||'Unknown'}</p>
 {data?.missing_information?.length?<p>Missing information: {data.missing_information.join(', ')}</p>:null}
 </section>
 <section className="panel stack"><h2>Human review</h2><p className="muted">Simulation only. Suggested agency: {data?.recommended_agency||'Unknown'}</p>
 <label>Agency<select value={agency} onChange={e=>setAgency(e.target.value)}>{['Unknown','Bomba','PDRM','KKM/Ambulance','APM','NADMA','Other'].map(item=><option key={item}>{item}</option>)}</select></label>
 <label>Dispatcher notes<textarea rows={3} value={notes} maxLength={1200} onChange={e=>setNotes(e.target.value)}/></label><div className="actions"><button className="button secondary" disabled={busy} onClick={()=>void change()}>Save review notes</button>
 {allowed[record.status]?.map(status=><button className="button primary" disabled={busy} key={status} onClick={()=>void change(status)}>{actionLabels[status]}</button>)}</div>{error&&<p role="alert">{error}</p>}
 <h3>Case events</h3><ol>{timeline.data?.map((event,index)=><li key={index}>{new Date(event.timestamp).toLocaleTimeString()} · {event.actor} · {event.event.replaceAll('_',' ')}</li>)}</ol>
 </section></div>
}
