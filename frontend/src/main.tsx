import { lazy, Suspense } from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter, Link, Route, Routes } from 'react-router-dom'
import { Caller, CallerStatus } from './caller'
import { FloodModel } from './flood-model'
import { Demo } from './demo'
import { LandingOverview } from './landing'
import { Layout } from './shared'
import './i18n'
import './styles.css'

const Dispatcher=lazy(()=>import('./dispatcher').then(module=>({default:module.Dispatcher})))
const Login=lazy(()=>import('./dispatcher').then(module=>({default:module.Login})))
const FloodSafety=lazy(()=>import('./flood-safety').then(module=>({default:module.FloodSafety})))
createRoot(document.getElementById('root')!).render(<BrowserRouter><Layout><Suspense fallback={<p role="status">Loading workspace…</p>}><Routes>
 <Route path="/" element={<Caller/>}/><Route path="/case/:id" element={<CallerStatus/>}/><Route path="/dispatch" element={<Dispatcher/>}/>
 <Route path="/dispatch/login" element={<FloodSafety/>}/><Route path="/dispatch/authenticate" element={<Login/>}/><Route path="/about" element={<LandingOverview/>}/><Route path="/flood-model" element={<FloodModel/>}/><Route path="/demo" element={<Demo/>}/><Route path="*" element={<div><h1>Page not found</h1><Link to="/">Return to caller</Link></div>}/>
</Routes></Suspense></Layout></BrowserRouter>)
if(import.meta.env.PROD&&'serviceWorker' in navigator) void navigator.serviceWorker.register('/sw.js').catch(()=>{})
