import { lazy, Suspense, useEffect, useState } from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter, Link, Route, Routes } from 'react-router-dom'
import { request, type Scenario } from './api'
import { Caller, CallerStatus } from './caller'
import { Call999, Layout, Notice } from './shared'
import './i18n'
import './styles.css'

const Dispatcher=lazy(()=>import('./dispatcher').then(module=>({default:module.Dispatcher})))
const Login=lazy(()=>import('./dispatcher').then(module=>({default:module.Login})))
function About(){return <div className="narrow stack"><Notice/><h1>About SELAMAT SOS</h1><p className="lead">A multilingual emergency communication bridge for Malaysia.</p><section className="panel stack"><h2>Why it exists</h2><p>A fictional caller trapped in a vehicle during a flood may know the general area but struggle to explain where they are. A low battery and weak signal can shorten the time available to communicate.</p><h2>What the prototype demonstrates</h2><p>A caller can prepare a report, optionally attach device-reported coordinates and share a bilingual draft when analysis is available. A simulated dispatcher can review the original and update the demo case status.</p><p>AI translations and urgency suggestions require human review. Device coordinates have uncertainty. Offline entries can remain on the device until the app is open and connected.</p><Call999/></section></div>}
function Demo(){
 const [items,setItems]=useState<Scenario[]>([]);const [error,setError]=useState(false)
 useEffect(()=>{void request<Scenario[]>('/api/demo/scenarios').then(setItems).catch(()=>setError(true))},[])
 return <div className="narrow stack"><Notice/><h1>Fictional scenario library</h1><p className="lead">Open a scenario in the caller form. Review it before sending.</p>{error&&<p role="alert">The demo server is unavailable.</p>}
 {items.map(item=><article className="panel stack" key={item.id}><h2>{item.id} · {item.category}</h2><p lang={item.language} className="original">{item.text}</p><Link className="button primary" to="/" state={item}>Open in caller form</Link></article>)}</div>
}
createRoot(document.getElementById('root')!).render(<BrowserRouter><Layout><Suspense fallback={<p role="status">Loading workspace…</p>}><Routes>
 <Route path="/" element={<Caller/>}/><Route path="/case/:id" element={<CallerStatus/>}/><Route path="/dispatch" element={<Dispatcher/>}/>
 <Route path="/dispatch/login" element={<Login/>}/><Route path="/about" element={<About/>}/><Route path="/demo" element={<Demo/>}/><Route path="*" element={<div><h1>Page not found</h1><Link to="/">Return to caller</Link></div>}/>
</Routes></Suspense></Layout></BrowserRouter>)
if(import.meta.env.PROD&&'serviceWorker' in navigator) void navigator.serviceWorker.register('/sw.js').catch(()=>{})
