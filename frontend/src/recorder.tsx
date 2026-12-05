import { useEffect, useRef, useState } from 'react'
import { useTranslation } from 'react-i18next'
import { CircleStop, Mic, Trash2 } from 'lucide-react'

export function Recorder({change,audio,onBusy}:{change:(value:Blob|undefined)=>void;audio?:Blob;onBusy:(busy:boolean)=>void}){
 const {t}=useTranslation()
 const machine=useRef<MediaRecorder|null>(null);const media=useRef<MediaStream|null>(null);const timeout=useRef<number|undefined>(undefined)
 const active=useRef(true)
 const [recording,setRecording]=useState(false);const [seconds,setSeconds]=useState(0);const [url,setUrl]=useState<string>();const [failed,setFailed]=useState(false);const [waiting,setWaiting]=useState(false)
 useEffect(()=>{active.current=true;return()=>{active.current=false;window.clearTimeout(timeout.current);media.current?.getTracks().forEach(track=>track.stop())}},[])
 useEffect(()=>{if(!audio){setUrl(undefined);return}const link=URL.createObjectURL(audio);setUrl(link);return()=>URL.revokeObjectURL(link)},[audio])
 useEffect(()=>{if(!recording)return;const timer=window.setInterval(()=>setSeconds(value=>value+1),1000);return()=>window.clearInterval(timer)},[recording])
 function stop(){if(machine.current?.state==='recording')machine.current.stop()}
 async function start(){
  setWaiting(true);setFailed(false);onBusy(true);change(undefined)
  try {
   const type=['audio/webm;codecs=opus','audio/ogg;codecs=opus','audio/mp4'].find(item=>MediaRecorder.isTypeSupported(item))
   if(!type) throw new Error('No compatible format')
   const stream=await navigator.mediaDevices.getUserMedia({audio:true})
   if(!active.current){stream.getTracks().forEach(track=>track.stop());return}
   media.current=stream
   const recorder=new MediaRecorder(stream,{mimeType:type,audioBitsPerSecond:32000})
   machine.current=recorder
   const chunks:Blob[]=[]
   recorder.ondataavailable=event=>{if(event.data.size)chunks.push(event.data)}
   recorder.onstop=()=>{window.clearTimeout(timeout.current);stream.getTracks().forEach(track=>track.stop());if(!active.current)return;setRecording(false);onBusy(false)
    const blob=new Blob(chunks,{type:type.split(';')[0]});if(!blob.size||blob.size>2*1024*1024){setFailed(true);return}change(blob)}
   recorder.start(250);setSeconds(0);setRecording(true);timeout.current=window.setTimeout(stop,60000)
  }catch{media.current?.getTracks().forEach(track=>track.stop());if(active.current){setFailed(true);onBusy(false)}}
  finally{if(active.current)setWaiting(false)}
 }
 return <div className="record"><p>{t('voice')}</p><div className="actions">
 {recording?<button type="button" className="button sos-mic recording" aria-label={t('stop')} onClick={stop}><CircleStop size={28} aria-hidden="true"/><strong>{t('stop')}</strong><span className="recording-time">{seconds}s</span></button>:<button type="button" className="button sos-mic" aria-label={t('start')} disabled={waiting} onClick={()=>void start()}><Mic size={32} aria-hidden="true"/><strong>SOS</strong><span>{t('start')}</span></button>}
 {audio&&!recording&&<button type="button" className="button secondary" onClick={()=>change(undefined)}><Trash2 size={17}/>{t('remove')}</button>}</div>
 {url&&<audio controls src={url}/>} {failed&&<p role="alert">{t('audioError')}</p>}</div>
}
