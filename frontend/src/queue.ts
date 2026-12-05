import { openDB } from 'idb'
import type { Report } from './api'
export type Queued = {report:Report; token:string; queuedAt:number}
export const retention = 24*60*60*1000
const db = () => openDB('selamat-sos',1,{upgrade(store){store.createObjectStore('reports')}})
export async function queue(entry:Queued){return (await db()).put('reports',entry,entry.report.idempotency_key)}
export async function removeQueued(id:string){return (await db()).delete('reports',id)}
export async function readQueue(){
 const database=await db()
 const transaction=database.transaction('reports','readwrite')
 const store=transaction.objectStore('reports')
 const [keys,values]=await Promise.all([store.getAllKeys(),store.getAll()])
 const now=Date.now()
 const entries:Queued[]=[]
 for(let index=0;index<values.length;index++){
  const value=values[index] as Partial<Queued>|null
  const report=value?.report
  const id=report&&typeof report==='object'?'idempotency_key' in report?report.idempotency_key:undefined:undefined
  const queuedAt=value?.queuedAt
  const valid=typeof id==='string'&&typeof value?.token==='string'&&value.token.length>0&&
   typeof queuedAt==='number'&&Number.isFinite(queuedAt)&&queuedAt<=now
  if(!valid||now-(queuedAt??0)>=retention){await store.delete(keys[index]);continue}
  entries.push(value as Queued)
 }
 await transaction.done
 return entries
}
