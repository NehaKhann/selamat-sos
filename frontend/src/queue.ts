import { openDB } from 'idb'
import type { Report } from './api'
export type Queued = {report:Report; token:string; queuedAt:number}
export const retention = 24*60*60*1000
const db = () => openDB('selamat-sos',1,{upgrade(store){store.createObjectStore('reports')}})
export async function queue(entry:Queued){return (await db()).put('reports',entry,entry.report.idempotency_key)}
export async function removeQueued(id:string){return (await db()).delete('reports',id)}
export async function readQueue(){
 const store=await db()
 const entries=await store.getAll('reports') as Queued[]
 await Promise.all(entries.filter(entry=>Date.now()-entry.queuedAt>=retention).map(entry=>removeQueued(entry.report.idempotency_key)))
 return entries.filter(entry=>Date.now()-entry.queuedAt<retention)
}
