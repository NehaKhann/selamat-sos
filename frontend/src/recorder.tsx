import { useEffect, useRef, useState } from 'react'
import { useTranslation } from 'react-i18next'
import { CircleStop, FileText, Mic, Trash2 } from 'lucide-react'

type SpeechLike = { lang:string; continuous:boolean; interimResults:boolean; onresult:((event:{resultIndex:number;results:ArrayLike<{0:{transcript:string}}>})=>void)|null; onerror:(()=>void)|null; start:()=>void; stop:()=>void }
type SpeechWindow = Window & { SpeechRecognition?:new()=>SpeechLike; webkitSpeechRecognition?:new()=>SpeechLike }

export function Recorder({change,audio,onBusy,onTranscript,transcribe,language}:{change:(value:Blob|undefined)=>void;audio?:Blob;onBusy:(busy:boolean)=>void;onTranscript:(value:string)=>void;transcribe:boolean;language:string}){
 const {t}=useTranslation()
 const machine=useRef<MediaRecorder|null>(null);const media=useRef<MediaStream|null>(null);const timeout=useRef<number|undefined>(undefined);const speech=useRef<SpeechLike|undefined>(undefined)
 const active=useRef(true)
 const [recording,setRecording]=useState(false);const [seconds,setSeconds]=useState(0);const [url,setUrl]=useState<string>();const [failed,setFailed]=useState(false);const [waiting,setWaiting]=useState(false);const [transcript,setTranscript]=useState('');const [speechFailed,setSpeechFailed]=useState(false)
 useEffect(()=>{active.current=true;return()=>{active.current=false;window.clearTimeout(timeout.current);speech.current?.stop();media.current?.getTracks().forEach(track=>track.stop())}},[])
 useEffect(()=>{if(!audio){setUrl(undefined);return}const link=URL.createObjectURL(audio);setUrl(link);return()=>URL.revokeObjectURL(link)},[audio])
 useEffect(()=>{if(!recording)return;const timer=window.setInterval(()=>setSeconds(value=>value+1),1000);return()=>window.clearInterval(timer)},[recording])
 const orb=useRef<HTMLSpanElement>(null)
 useEffect(()=>{
  if(!recording||!media.current||!orb.current||!window.AudioContext||matchMedia('(prefers-reduced-motion: reduce)').matches)return
  const context=new AudioContext()
  const source=context.createMediaStreamSource(media.current)
  const analyser=context.createAnalyser()
  source.connect(analyser)
  analyser.fftSize=256
  const samples=new Uint8Array(analyser.fftSize)
  const timer=window.setInterval(()=>{
   if(document.hidden||!orb.current)return
   analyser.getByteTimeDomainData(samples)
   const peak=samples.reduce((max,n)=>Math.max(max,Math.abs(n-128)),0)
   orb.current.style.transform='scale('+String(1+peak/256)+')'
  },100)
  return ()=>{clearInterval(timer);source.disconnect();analyser.disconnect();void context.close()}
 },[recording])
 function stop(){if(machine.current?.state==='recording')machine.current.stop();speech.current?.stop()}
 async function start(){
  setWaiting(true);setFailed(false);setTranscript('');setSpeechFailed(false);onBusy(true)
  try {
   const type=['audio/webm;codecs=opus','audio/ogg;codecs=opus','audio/mp4'].find(item=>MediaRecorder.isTypeSupported(item))
   if(!type) throw new Error('No compatible format')
   const stream=await navigator.mediaDevices.getUserMedia({audio:true})
   if(!active.current){stream.getTracks().forEach(track=>track.stop());return}
   media.current=stream
   const recorder=new MediaRecorder(stream,{mimeType:type,audioBitsPerSecond:32000});machine.current=recorder;const chunks:Blob[]=[]
   recorder.ondataavailable=event=>{if(event.data.size)chunks.push(event.data)}
   recorder.onstop=()=>{window.clearTimeout(timeout.current);stream.getTracks().forEach(track=>track.stop());if(!active.current)return;setRecording(false);onBusy(false)
    const blob=new Blob(chunks,{type:type.split(';')[0]});if(!blob.size||blob.size>2*1024*1024){setFailed(true);return}change(blob)}
   recorder.start(250);setSeconds(0);setRecording(true)
   if(transcribe){const Ctor=(window as SpeechWindow).SpeechRecognition||(window as SpeechWindow).webkitSpeechRecognition
    if(Ctor){const recognizer=new Ctor();speech.current=recognizer;recognizer.lang=language==='ms'?'ms-MY':language==='zh'?'zh-CN':language==='ta'?'ta-IN':'en-MY';recognizer.continuous=true;recognizer.interimResults=true
     recognizer.onresult=event=>{let value='';for(let i=0;i<event.results.length;i++)value+=event.results[i][0].transcript;setTranscript(value)}
     recognizer.onerror=()=>setSpeechFailed(true);try{recognizer.start()}catch{setSpeechFailed(true)}
    }else setSpeechFailed(true)
   }
   timeout.current=window.setTimeout(stop,60000)
  }catch{media.current?.getTracks().forEach(track=>track.stop());if(active.current){setFailed(true);onBusy(false)}}
  finally{if(active.current)setWaiting(false)}
 }
 return <div className="record"><p>{t('voice')}</p><div className="actions">
 {recording?<button type="button" className="button sos-mic recording" aria-label={t('stop')+' · '+seconds+'s'} onClick={stop}><span ref={orb} aria-hidden="true" className="voice-orb"/><CircleStop size={28} aria-hidden="true"/><strong>{t('stop')}</strong><span className="recording-time">{seconds}s</span></button>:<button type="button" className="button sos-mic" aria-label={t('start')} disabled={waiting} onClick={()=>void start()}><Mic size={32} aria-hidden="true"/><strong>SOS</strong><span>{t('start')}</span></button>}
 {audio&&!recording&&<button type="button" className="button secondary" onClick={()=>change(undefined)}><Trash2 size={17}/>{t('remove')}</button>}</div>
 {url&&<audio controls src={url}/>} {transcribe&&<div className="transcript" aria-live="polite"><strong>{t('transcriptTitle')}</strong>{transcript?<><p className="original">{transcript}</p>{!recording&&<button type="button" className="button secondary" onClick={()=>onTranscript(transcript)}><FileText size={16} aria-hidden="true"/>{t('transcriptUse')}</button>}</>:<p className="muted">{recording?t('transcriptListening'):speechFailed?t('transcriptBrowserUnavailable'):t('transcriptWaiting')}</p>}</div>} {failed&&<p role="alert">{t('audioError')}</p>}</div>
}
