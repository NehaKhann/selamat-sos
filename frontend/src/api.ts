export const categories = ['flood','fire','accident','medical','crime','other'] as const
export type Category = typeof categories[number]
export type Report = {
  idempotency_key: string; category: Category; text?: string; language?: string; consent: true; fictional: true
  latitude?: number; longitude?: number; accuracy_m?: number; location_timestamp?: string; location_source?:'device'|'fictional'
  manual_location?: string; people_count?: number; battery_pct?: number; network?: string; survival?: true;
  injured?: boolean; children?: boolean; elderly?: boolean; mobility_limitations?: boolean; audio_consent?: true
}
export type Analysis = {
  mode: string; warning?: string; summary_en?: string; summary_ms?: string; translated_en?: string; translated_ms?: string
  final_urgency: string; ai_urgency: string; final_urgency_reason?: string; model?: string; duration_ms:number; source_language?:string;
  communication_constraints?:string[];
  emergency_type?:string; situation?:string; trapped_count?:number; entrapment?:string; injuries?:string;
  children?:boolean; elderly?:boolean; mobility_constraints?:string; connectivity?:string; location_clues?:string[];
  recommended_agency?:string; people_count?:number; battery_pct?:number; missing_information?:string[]; hazards?:string[];
  evidence?:{field:string;value:string;source_excerpt:string}[]; triggered_rules:{rule:string;excerpt:string}[];
  clarifications:{field:string;question:string;why:string}[]
}
export type Case = {
 id:string; reference:string; status:string; processing_status:string; created_at:string; updated_at:string;
 report:Report; transcript?:string; intelligence?:Analysis; revision:number; assigned_agency?:string; notes?:string; has_audio?:boolean
}
export type Scenario = {id:string;language:string;category:Category;text:string}
export type WeatherContext = {
 incident_id:string;status:string;location_match:{method:string;accuracy_m?:number|null;area?:string|null;explanation:string};
 observations:unknown[];forecast:WeatherForecast[];area_forecasts?:WeatherForecast[];
 warnings:{type:string;issued_at?:string|null;valid_from?:string|null;valid_to?:string|null;heading?:string;text?:string;instruction?:string;source:string}[];
 summary:{text:string;indicators:string[];limitations:string[]};sources:{name:string;dataset:string;license:string;attribution:string;retrieved_at:string;stale:boolean}[];feed_status?:{forecast:string;warnings:string};real_emergency:string
}
export type WeatherForecast = {area?:string;area_id?:string;date?:string;morning?:string;afternoon?:string;night?:string;summary?:string;summary_when?:string;min_temp_c?:number|null;max_temp_c?:number|null;source:string}
export type CasePhoto = {id:string;uploaded_at:string;uploader:string;mime_type:string;evidence_notice:string}
export const base = (import.meta.env.VITE_API_BASE_URL || 'http://127.0.0.1:8000').replace(/\/$/, '')
export class ApiError extends Error { constructor(readonly status:number, message:string){super(message)} }
export const canQueue = (error:unknown) => !(error instanceof ApiError) || [408,425,429].includes(error.status) || error.status >= 500
export async function request<T>(path:string, options: {token?:string; method?:string; data?:unknown; signal?:AbortSignal} = {}):Promise<T> {
 const form = options.data instanceof FormData
 const timeout = AbortSignal.timeout(15000)
 const res = await fetch(base+path,{method:options.method, signal:options.signal ? AbortSignal.any([options.signal,timeout]) : timeout, cache:'no-store',
   headers:{...(options.token ? {Authorization:'Bearer '+options.token}:{}), ...(options.data && !form ? {'Content-Type':'application/json'}:{})},
   body: options.data ? (form ? options.data as FormData : JSON.stringify(options.data)) : undefined})
 if(!res.ok){const payload=await res.json().catch(()=>null);throw new ApiError(res.status,typeof payload?.detail==='string'?payload.detail:'The demo server could not complete the request.')}
 return res.json()
}
export function privateToken(){return Array.from(crypto.getRandomValues(new Uint8Array(32)),n=>n.toString(16).padStart(2,'0')).join('')}
export const payloadBytes = (value:unknown) => new TextEncoder().encode(JSON.stringify(value)).length
export function sendReport(report:Report, token:string, audio?:Blob){
 let data:Report|FormData=report
 if(audio){const form=new FormData();form.set('report',JSON.stringify(report));form.set('audio',audio,'demo-recording');data=form}
 return request<Case>('/api/reports',{method:'POST',token,data,signal:AbortSignal.timeout(15000)})
}
export const validOptionalNumber=(value:string,max:number)=>value.trim()===''||(Number.isInteger(Number(value))&&Number(value)>=0&&Number(value)<=max)
export const accuracyLabel=(accuracy?:number)=>accuracy==null?'Unknown':`±${Math.round(accuracy)} m`
