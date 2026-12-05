import { useCallback, useEffect, useRef, useState, type FormEvent } from 'react'
import { Link, useLocation, useNavigate, useParams } from 'react-router-dom'
import { useTranslation } from 'react-i18next'
import { Activity, AlertCircle, Car, Droplets, Flame, MapPin, Radio, ShieldAlert, SignalLow } from 'lucide-react'
import { ApiError, canQueue, categories, payloadBytes, privateToken, request, sendReport, validOptionalNumber, type Case, type Category, type Report, type Scenario } from './api'
import { queue, readQueue, removeQueued, type Queued } from './queue'
import { Call999, Intelligence, Location, Notice, Share, usePoll } from './shared'
import { Recorder } from './recorder'
import { NearbyStations } from './nearby_stations'

const icons=[Droplets,Flame,Car,Activity,ShieldAlert,AlertCircle]
const optional=['injured','children','elderly','mobility_limitations'] as const
const labels={injured:'injured',children:'children',elderly:'elderly',mobility_limitations:'mobility'}
type Coords=Pick<Report,'latitude'|'longitude'|'accuracy_m'|'location_timestamp'|'location_source'>

export function Caller(){
 const {t,i18n}=useTranslation();const navigate=useNavigate();const route=useLocation()
 const scenario=route.state as Scenario|undefined
 const [category,setCategory]=useState<Category>(scenario?.category||'other')
 const [text,setText]=useState(scenario?.text||'');const [audio,setAudio]=useState<Blob>();const [audioConsent,setAudioConsent]=useState(false)
 const [audioBusy,setAudioBusy]=useState(false);const [queueBusy,setQueueBusy]=useState(false)
 const [location,setLocation]=useState<Coords>();const [locating,setLocating]=useState(false);const [gpsError,setGpsError]=useState(false)
 const [manual,setManual]=useState('');const [battery,setBattery]=useState('');const [people,setPeople]=useState('')
 const [network,setNetwork]=useState('unknown');const [details,setDetails]=useState<Partial<Record<typeof optional[number],boolean>>>({})
 const [survival,setSurvival]=useState(false);const [offline,setOffline]=useState(!navigator.onLine);const [allowQueue,setAllowQueue]=useState(false);const [consent,setConsent]=useState(false)
 const [review,setReview]=useState(false);const [working,setWorking]=useState(false);const [error,setError]=useState('');const [queued,setQueued]=useState<Queued[]>([]);const [queueStatus,setQueueStatus]=useState('')
 const [submitted,setSubmitted]=useState<{id:string; reference:string}>()
 const retrying=useRef(false);const identity=useRef<{id:string;token:string}|null>(null)
 const language=scenario?.language||i18n.resolvedLanguage||'en'
 function build(id:string):Report{
  return {idempotency_key:id,category, consent:true, fictional:true, ...(text.trim()?{text:text.trim()}:{}),language,...location,
   ...(manual.trim()?{manual_location:manual.trim()}:{}),...(people.trim()?{people_count:Number(people)}:{}),
   ...(battery.trim()?{battery_pct:Number(battery)}:{}),...(network!=='unknown'?{network}:{}), ...details,
   ...(survival?{survival:true}:{}),...(audio&&!survival&&audioConsent?{audio_consent:true}:{})}
 }
 const preview=build('00000000-0000-4000-8000-000000000000')
 const bytes=payloadBytes(preview)
 const constrained=offline||network==='weak'||network==='offline'||(battery!==''&&Number(battery)<=5)
 const refreshQueue=useCallback(()=>readQueue().then(setQueued).catch(()=>setQueueStatus(t('queueStorageError'))),[t])
 const retry=useCallback(async()=>{
  if(retrying.current||!navigator.onLine)return
  retrying.current=true
  setQueueBusy(true)
  try{const items=await readQueue()
   for(const item of items){
    setQueueStatus(t('queueRetrying'))
    try{const row=await sendReport(item.report,item.token);sessionStorage.setItem('sos-case-'+row.id,item.token)
      await removeQueued(item.report.idempotency_key);setSubmitted({id:row.id,reference:row.reference});setQueueStatus(t('received'))}
    catch{setQueueStatus(t('queueStillLocal'));break}
   }
  }catch{setQueueStatus(t('queueStorageError'))}
  finally{setQueueBusy(false);retrying.current=false;void refreshQueue()}
 },[refreshQueue,t])
 useEffect(()=>{
  void refreshQueue()
  void retry()
  const online=()=>{setOffline(false);void retry()}
  const disconnected=()=>setOffline(true)
  window.addEventListener('online',online);window.addEventListener('offline',disconnected)
  return()=>{window.removeEventListener('online',online);window.removeEventListener('offline',disconnected)}
 },[refreshQueue,retry])
 function capture(){
  setGpsError(false)
  if(!navigator.geolocation){setGpsError(true);return}
  setLocating(true)
  navigator.geolocation.getCurrentPosition(position=>{
   setLocation({latitude:position.coords.latitude,longitude:position.coords.longitude,accuracy_m:position.coords.accuracy,location_timestamp:new Date(position.timestamp).toISOString(),location_source:'device'})
   setLocating(false)
  },()=>{setGpsError(true);setLocating(false)},{timeout:9000,maximumAge:0,enableHighAccuracy:false})
 }
 function verify(event:FormEvent){
  event.preventDefault();setError('')
  if(audioBusy||locating)return
  if(!text.trim()&&(!audio||survival)){setError(t('missing'));return}
  if(!validOptionalNumber(battery,100)||!validOptionalNumber(people,1000)){setError(t('invalid'));return}
  if(survival&&bytes>=1024){setError(t('tooLarge'));return}
  if(audio&&!survival&&!audioConsent){setError(t('audioConsent'));return}
  setReview(true)
 }
 async function submit(){
  if(!consent||working)return
  setWorking(true);setError('')
  const key=identity.current??={id:crypto.randomUUID(),token:privateToken()}
  const report=build(key.id)
  const recording=survival?undefined:audio
  try{
   let row:Case
   try{row=await sendReport(report,key.token,recording)}
   catch(e){
    if(!canQueue(e)||!allowQueue||recording)throw e
    await queue({report,token:key.token,queuedAt:Date.now()});await refreshQueue()
    setQueueStatus(t('queued'));setReview(false);identity.current=null;setText('');setConsent(false);return
   }
   sessionStorage.setItem('sos-case-'+row.id,key.token)
   navigate('/case/'+row.id)
  }catch(e){setError(e instanceof ApiError&&i18n.resolvedLanguage==='en'?e.message:t('submitError'))}
  finally{setWorking(false)}
 }
 return <div className="caller caller-home"><section className="editorial-hero"><div className="hero-title"><span className="eyebrow"><Radio size={15}/>{t('heroEyebrow')}</span><h1>{t('heroTitle')}<span aria-hidden="true">.</span></h1></div><div className="hero-aside"><span className="plus-mark" aria-hidden="true">+</span><p>{t('heroAside')}</p><em>{t('heroNote')}</em></div></section>
  <Notice/>
  {!review&&<section className="help-hub" aria-label={t('category')}><div className="emergency-card"><span className="section-kicker">● &nbsp;{t('emergencyQuestion')}</span><div className="emergency-main"><div><h2>{t('emergencyHeading')}</h2><p>{t('emergencyCopy')}</p></div><Call999/></div><div className="emergency-foot"><span>{t('emergencyNumber')} <strong>999</strong></span><span>{t('callHint')}</span></div></div><div className="service-card"><span className="section-kicker">{t('chooseHelp')}</span><div className="service-list">{categories.map((item,index)=>{const Icon=icons[index];return <button type="button" key={item} aria-pressed={category===item} onClick={()=>{setCategory(item);document.getElementById('report-text')?.focus()}}><Icon aria-hidden="true"/><span><strong>{t(item)}</strong><small>{t(`${item}Hint`)}</small></span><span className="service-arrow" aria-hidden="true">↗</span></button>})}</div></div></section>}
<<<<<<< Updated upstream
  {!review&&!survival&&<><label className="check"><input type="checkbox" checked={audioConsent} onChange={e=>setAudioConsent(e.target.checked)}/>{t('audioConsent')}</label><Recorder change={value=>{setAudio(value);if(!value&&audio)setAudioConsent(false)}} audio={audio} onBusy={setAudioBusy} transcribe={audioConsent} language={language}/></>}
=======
  {!review&&!survival&&<><label className="check"><input type="checkbox" checked={audioConsent} onChange={e=>setAudioConsent(e.target.checked)}/>{t('audioConsent')}</label><Recorder change={value=>{setAudio(value);if(!value)setAudioConsent(false)}} audio={audio} onBusy={setAudioBusy} transcribe={audioConsent} language={language}/></>}
>>>>>>> Stashed changes
  <div className="language-pills" role="group" aria-label={t('language')}>
   {([['ms','Bahasa Melayu'],['en','English'],['zh','中文'],['ta','தமிழ்']] as const).map(([code,label])=>
    <button type="button" key={code} lang={code} aria-pressed={i18n.resolvedLanguage===code} onClick={()=>void i18n.changeLanguage(code)}>{label}</button>)}
  </div>
  {constrained&&!survival&&<p className="low" role="status"><SignalLow size={18}/>{t('compact')} · {t('survival')}</p>}
  <section className="panel mode"><div><h2>{t('survival')}</h2><p className="muted">{t('compact')}</p></div><label className="switch"><input type="checkbox" role="switch" aria-label={t('survival')} checked={survival} disabled={review||audioBusy} onChange={e=>setSurvival(e.target.checked)}/><span aria-hidden="true"/></label></section>
  {review?<section id="report" className="panel stack"><div className="split"><h2>{t('review')}</h2><button className="button secondary" onClick={()=>setReview(false)} disabled={working}>{t('edit')}</button></div>
   <p className="tag">{t(category)}</p><p className="original">{text||t('voice')}</p>
<<<<<<< Updated upstream
   <Location report={preview}/><NearbyStations/><p>{t('people')}: {people||t('unknown')} · {t('battery')}: {battery||t('unknown')} · {t('network')}: {t(network)}</p>
=======
   <section id="location" className="location-block"><div className="location-heading"><div><span className="section-kicker">01 / {t('locationStep')}</span><h2>{t('locationHeadline')}</h2></div><MapPin aria-hidden="true"/></div><Location report={preview}/><NearbyStations/></section><p>{t('people')}: {people||t('unknown')} · {t('battery')}: {battery||t('unknown')} · {t('network')}: {t(network)}</p>
>>>>>>> Stashed changes
   {optional.filter(key=>details[key]!=null).map(key=><p key={key}>{t(labels[key])}: {t(details[key]?'yes':'no')}</p>)}
   {survival&&<p className="muted">{bytes} bytes / 1 KB</p>}
   <label className="check"><input type="checkbox" checked={consent} onChange={e=>setConsent(e.target.checked)}/>{t('consent')}</label>
   {(survival||offline)&&(!audio||survival)&&<label className="check"><input type="checkbox" checked={allowQueue} onChange={e=>setAllowQueue(e.target.checked)}/>{t('saveOffline')}</label>}
   <button className="button primary" disabled={!consent||working} onClick={()=>void submit()}>{working?t('preparing'):t('send')}</button><Share report={preview}/>
  </section>:<form id="report" className="panel stack intake-form" onSubmit={verify}>
   <div className="form-heading"><span className="section-kicker">02 / {t('reportStep')}</span><h2>{t('describe')}</h2><p className="muted">{t('fictional')}</p></div>
   <label><span className="sr-only">{t('describe')}</span><textarea id="report-text" rows={4} value={text} onChange={e=>setText(e.target.value)} maxLength={1500} placeholder={t('fictional')}/></label>
   <section id="location" className="location-block"><div className="location-heading"><div><span className="section-kicker">01 / {t('locationStep')}</span><h2>{t('locationHeadline')}</h2><p className="muted">{t('locationIntro')}</p></div><MapPin aria-hidden="true"/></div><div className="location-actions"><button type="button" className="button location-action" disabled={locating} onClick={capture}><MapPin size={19}/>{locating?t('locating'):t('gps')}<span aria-hidden="true">↗</span></button>
    {scenario&&<button type="button" className="button secondary" onClick={()=>setLocation({latitude:3.057,longitude:101.7,location_timestamp:new Date().toISOString(),location_source:'fictional'})}>{t('fictionalCoordinates')}</button>}</div>
   {gpsError&&<p role="alert">{t('gpsError')}</p>}
   {location&&<div className="location-result"><Location report={preview}/><button type="button" className="button secondary" onClick={()=>setLocation(undefined)}>{t('delete')} · {t('gpsCaptured')}</button></div>}
   <label className="manual-location">{t('manual')}<input value={manual} onChange={e=>setManual(e.target.value)} maxLength={180}/></label><NearbyStations/><p className="privacy-note"><MapPin size={15} aria-hidden="true"/>{t('locationPrivacy')}</p></section>
<<<<<<< Updated upstream
   <details><summary>{t('more')} · {t(category)}</summary><div className="stack">
=======
   <details className="more-details"><summary className="more-summary"><span className="more-summary-label">{t('more')}</span><span className="more-summary-category">{t(category)}</span><span className="more-chevron" aria-hidden="true"/></summary><div className="stack more-content">
>>>>>>> Stashed changes
   <div className="columns three"><label>{t('people')}<input inputMode="numeric" value={people} onChange={e=>setPeople(e.target.value)}/></label><label>{t('battery')}<input inputMode="numeric" value={battery} onChange={e=>setBattery(e.target.value)}/></label>
   <label>{t('network')}<select value={network} onChange={e=>setNetwork(e.target.value)}>{['unknown','stable','weak','offline'].map(value=><option key={value} value={value}>{t(value)}</option>)}</select></label></div>
   {!survival&&<div className="columns">{optional.map(key=><label key={key}>{t(labels[key])}<select value={details[key]==null?'':String(details[key])} onChange={e=>setDetails(value=>({...value,[key]:e.target.value===''?undefined:e.target.value==='true'}))}><option value="">{t('unknown')}</option><option value="true">{t('yes')}</option><option value="false">{t('no')}</option></select></label>)}</div>}
   </div></details>
   <button className="button primary" type="submit" disabled={audioBusy||locating}>{t('review')}</button>
  </form>}
  <section id="safety-guides" className="safety-guides"><div className="guide-intro"><span className="section-kicker">03 / {t('guidesLabel')}</span><h2>{t('guidesHeadline')}</h2><p>{t('guidesIntro')}</p><em>{t('guidesNote')}</em></div><div className="guide-list">{['guideOne','guideTwo','guideThree','guideFour'].map((key,index)=><article key={key}><span>{String(index+1).padStart(2,'0')}</span><div><small>{t(`${key}Label`)}</small><h3>{t(`${key}Title`)}</h3></div><span aria-hidden="true">↗</span></article>)}<p className="guide-disclaimer">{t('guidesDisclaimer')}</p></div></section>
  {error&&<p className="notice" role="alert">{error}</p>}
  {(queued.length>0||queueStatus)&&<section className="panel stack"><h2>{queued.length ? t('queued'):t('status')}</h2><p role="status">{queueStatus}</p>
   {queued.map(item=><div className="split" key={item.report.idempotency_key}><span>{t(item.report.category)} · {new Date(item.queuedAt).toLocaleTimeString()}</span><button type="button" className="button secondary" disabled={queueBusy} onClick={()=>void removeQueued(item.report.idempotency_key).then(refreshQueue).catch(()=>setQueueStatus(t('queueDeleteError')))}>{t('delete')}</button></div>)}
   {queued.length>0&&<button className="button secondary" disabled={queueBusy||offline} onClick={()=>void retry()}>{t('retry')}</button>}
   {submitted&&<Link to={'/case/'+submitted.id}>{submitted.reference}</Link>}
  </section>}
 </div>
}

export function CallerStatus(){
 const {id}=useParams();const {t}=useTranslation()
 const token=sessionStorage.getItem('sos-case-'+id)
 const fetchData=useCallback((signal:AbortSignal)=>request<Case>(`/api/reports/${id}/status`,{token:token||undefined,signal}),[id,token])
 const [skipped,setSkipped]=useState<string[]>([])
 const {data,error}=usePoll(fetchData,3000,!!token)
 return <div className="caller"><Notice/><div className="split"><h1>{t('status')}</h1><Call999/></div>
 {!token?<p role="alert">{t('privateUnavailable')}</p>:error?<p role="alert">{error}</p>:null}
 {token&&!data&&!error&&<p role="status">{t('processing')}</p>}
 {data&&<><section className="panel stack"><div className="split"><h2>{data.reference}</h2><span className="tag" role="status">{t(data.status)}</span></div><p role="status">{t(data.processing_status==='pending'?'processing':data.processing_status)}</p>
 <h3>{t('original')}</h3><p className="original">{data.report.text||t('voice')}</p>
 {data.report.audio_consent&&<div className="transcript" aria-live="polite"><h3>{t('transcriptTitle')}</h3><p className="muted">{t('transcriptAiNote')}</p>{data.transcript?<p className="original" lang={data.intelligence?.source_language}>{data.transcript}</p>:<p role="status">{['pending','processing'].includes(data.processing_status)?t('transcriptPending'):t('transcriptUnavailable')}</p>}</div>}
 <Location report={data.report}/>
 <Share report={data.report} analysis={data.intelligence}/></section>
 <Intelligence record={data}/>
 {data.intelligence?.clarifications.filter(item=>!skipped.includes(item.field)).map(item=><section className="panel stack" key={item.field}><h2>{t('clarification')}</h2><p>{item.question}</p><p className="muted">{item.why}</p><button className="button secondary" onClick={()=>setSkipped(value=>[...value,item.field])}>{t('skip')}</button></section>)}</>}
 </div>
}
