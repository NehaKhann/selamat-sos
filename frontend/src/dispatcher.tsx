import { lazy, Suspense, useCallback, useEffect, useState, type FormEvent } from 'react'
import { Link, Navigate, useNavigate } from 'react-router-dom'
import { Activity, LogOut, RefreshCw, ShieldCheck } from 'lucide-react'
import { ApiError, base, categories, request, type Case, type CasePhoto, type Scenario, type WeatherContext } from './api'
import { attentionLabel, Intelligence, languageLabel, Location, Notice, usePoll } from './shared'
const CaseMap=lazy(()=>import('./map'))
const statuses={received:'Received by demo platform',acknowledged:'Demo dispatcher acknowledged',reviewing:'Demo dispatcher reviewing',dispatched:'Simulated dispatch',resolved:'Demo case resolved'}
const allowed:Record<string,string[]>={received:['acknowledged','reviewing'],acknowledged:['reviewing','dispatched','resolved'],reviewing:['dispatched','resolved'],dispatched:['resolved'],resolved:[]}
const actionLabels:Record<string,string>={acknowledged:'Acknowledge report',reviewing:'Mark as reviewing',dispatched:'Simulate dispatch',resolved:'Resolve demo case'}
type Event={timestamp:string;actor:string;event:string}
const key='selamat-dispatch'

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
 return token ? <Desk token={token}/> : <Navigate to="/dispatch/login" replace/>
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
 function logout(){sessionStorage.removeItem(key);navigate('/dispatch/login',{replace:true})}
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
 {networkError&&<p className="notice" role="alert">{networkError} <Link to="/dispatch/login">Sign in again</Link></p>}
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
 <Intelligence record={record}/><section className="panel stack">
 <h3>Original message</h3><p className="original">{record.report.text||'Voice-only report'}</p>
 {record.transcript&&<><h3>Original-language transcript</h3><p className="original">{record.transcript}</p></>}
 {record.has_audio&&(audio?<audio controls src={audio}/>:<button className="button secondary" onClick={()=>void recording()}>Load private audio</button>)}
 <h3>Reported location</h3><Location report={record.report}/>
 <Suspense fallback={<p>Loading map…</p>}><CaseMap record={record}/></Suspense>
 <section className="weather-context stack" aria-label="Weather intelligence"><h3>Weather intelligence · advisory context</h3>
 {weatherError?<p role="status">{weatherError}</p>:weather?<>
 <p><strong>Location match:</strong> {weather.location_match.method.replaceAll('_',' ')} · {weather.location_match.area||'No matched area'}{weather.location_match.accuracy_m!=null?` · reported ±${Math.round(weather.location_match.accuracy_m)} m`:''}</p><p>{weather.location_match.explanation}</p>
 <p><strong>Summary:</strong> {weather.summary.text}</p><ul>{weather.summary.indicators.map(item=><li key={item}>{item.replaceAll('_',' ')}</li>)}{weather.summary.limitations.map(item=><li key={item}>Limitation: {item}</li>)}</ul>
 <h4>Official warnings</h4>{weather.warnings.length?weather.warnings.map((item,index)=><article key={index}><strong>{item.heading||item.type}</strong><p>{item.text}</p><p>Issued: {item.issued_at?new Date(item.issued_at).toLocaleString('en-MY',{timeZone:'Asia/Kuala_Lumpur'}):'Not provided'} · Valid from: {item.valid_from?new Date(item.valid_from).toLocaleString('en-MY',{timeZone:'Asia/Kuala_Lumpur'}):'Not provided'} · Valid until: {item.valid_to?new Date(item.valid_to).toLocaleString('en-MY',{timeZone:'Asia/Kuala_Lumpur'}):'Not provided'}</p><small>{item.source}</small></article>):<p>{weather.feed_status?.warnings==='unavailable'?'Weather data temporarily unavailable.':weather.feed_status?.warnings==='stale'?'No active warning found in the cached feed; verify current warnings with MET Malaysia.':'No active warning found in the available feed.'}</p>}
 <h4>Forecast</h4>{weather.forecast.length?weather.forecast.map((item,index)=><article key={index}><strong>{item.area} · {item.date}</strong><p>{item.summary||[item.morning,item.afternoon,item.night].filter(Boolean).join(' · ')}</p><small>{item.source}</small></article>):<p>No forecast area matched. Coordinates are not reverse geocoded.</p>}
 {weather.sources.map(source=><p key={source.dataset}><small>{source.attribution} {source.dataset} · {source.license} · Retrieved {new Date(source.retrieved_at).toLocaleString('en-MY',{timeZone:'Asia/Kuala_Lumpur'})}{source.stale?' · STALE CACHED DATA':''}</small></p>)}
 <p>{weather.real_emergency}</p></>:<p>Loading official weather context…</p>}
 <hr/><h4>Weather and flood photographs</h4><p>Photos are supporting evidence, not verified measurements. Uploading requires consent. The original is stored privately for the configured retention period (24 hours by default); its display copy has EXIF metadata removed.</p>
 <label className="check"><input type="checkbox" checked={photoConsent} onChange={event=>setPhotoConsent(event.target.checked)}/>I consent to attach this photo to this fictional case.</label>
 <label>Choose JPEG, PNG, or WebP (up to 5 MB)<input type="file" accept="image/jpeg,image/png,image/webp" disabled={!photoConsent||photoBusy} onChange={event=>void uploadPhoto(event.target.files?.[0])}/></label>
 {photoError&&<p role="alert">{photoError}</p>}{photos.map(item=><button className="button secondary" key={item.id} onClick={()=>void viewPhoto(item.id)}>View private photo · {new Date(item.uploaded_at).toLocaleString('en-MY',{timeZone:'Asia/Kuala_Lumpur'})} · {item.uploader}</button>)}
 {photoUrl&&<img className="case-photo" src={photoUrl} alt="Unverified supporting weather photograph"/>}
 </section>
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
