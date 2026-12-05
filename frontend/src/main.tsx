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
<<<<<<< Updated upstream
function About(){return <div className="narrow stack"><Notice/><h1>SELAMAT SOS</h1><p className="lead">AI-Powered Emergency Communication Bridge</p><p>Every language. Every second. Every life matters.</p><section className="panel stack"><h2>Why it exists</h2><p>An anonymized Malaysian flood experience inspired this prototype. A low battery and weak signal can shorten the time available to describe an emergency. The prototype also covers fires, accidents, medical emergencies, crime and other incidents.</p><h2>Emergency Information Extraction Engine (EIEE)</h2><p>Traditional translation translates what someone says. SELAMAT SOS extracts what a responder needs to know.</p><p>The engine prepares structured information and English and Bahasa Melayu drafts from multilingual voice or text when analysis is available. It keeps original source information and caller-supplied GPS available for review. Attention flags support human judgment. All dispatch actions are simulated.</p><p>Inclusive Services &amp; Language Accessibility · Climate Resilience &amp; Circular Cities</p><Call999/></section></div>}
=======
const FloodModel=lazy(()=>import('./flood-model').then(module=>({default:module.FloodModel})))
function About(){return <div className="narrow stack"><Notice/><h1>SELAMAT SOS</h1><p className="lead">AI-Powered Emergency Communication Bridge</p><p>Every language. Every second. Every life matters.</p><section className="panel stack jps-projects"><div><p className="eyebrow">KONTEKS MITIGASI BANJIR</p><h2>Projek mitigasi banjir JPS Selangor</h2><p className="muted">Status projek yang disenaraikan dalam dashboard rasmi JPS Selangor. Maklumat ini ialah konteks projek, bukan amaran banjir atau petunjuk keadaan semasa di sesuatu lokasi.</p></div><div className="project-counts"><article><strong>32</strong><span>Dalam pelaksanaan</span></article><article><strong>30</strong><span>Pra pelaksanaan</span></article></div><p className="jps-freshness">Snapshot retrieved 5 Dec 2026. Dashboard states "Dikemaskini pada 10/11/2026"; counts may be out of date.</p><a className="button secondary" href="https://jpsselgis.selangor.gov.my/portal/apps/opsdashboard/index.html#/c77f032296b345e0854405701c6f5c4f" target="_blank" rel="noreferrer">Open official JPS dashboard</a><p className="muted">Source: JPS Selangor, Dashboard Projek Mitigasi Banjir; figures queried from its public Projek JPS layer. SELAMAT SOS does not verify project completion or provide flood-safety assessments.</p><Link className="button secondary" to="/flood-model">Explore the illustrative flood model</Link></section><section className="panel stack"><h2>Why it exists</h2><p>An anonymized Malaysian flood experience inspired this prototype. A low battery and weak signal can shorten the time available to describe an emergency. The prototype also covers fires, accidents, medical emergencies, crime and other incidents.</p><h2>Emergency Information Extraction Engine (EIEE)</h2><p>Traditional translation translates what someone says. SELAMAT SOS extracts what a responder needs to know.</p><p>The engine prepares structured information and English and Bahasa Melayu drafts from multilingual voice or text when analysis is available. It keeps original source information and caller-supplied GPS available for review. Attention flags support human judgment. All dispatch actions are simulated.</p><p>Inclusive Services &amp; Language Accessibility · Climate Resilience &amp; Circular Cities</p><Call999/></section></div>}
>>>>>>> Stashed changes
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
