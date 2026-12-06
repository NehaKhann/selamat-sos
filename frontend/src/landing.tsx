import {useEffect,useRef,useState} from 'react'
import {Link} from 'react-router-dom'
import {useTranslation} from 'react-i18next'
import {Accessibility,Activity,ArrowUpRight,BatteryLow,CloudRain,CloudSun,Cloudy,Cpu,Database,FileText,Globe,Info,Languages,Layers,Lock,MapPin,Mic,Moon,Phone,Play,RotateCcw,Shield,ShieldAlert,Sparkles,Sun,Users,Waves} from 'lucide-react'
import './landing.css'

type HouseholdKey='A'|'B'|'C'|'D'
type UiLanguage='en'|'ms'|'zh'|'ta'

/* Reviewed fictional fixtures (V6 blueprint §11). No invented people counts, injuries or hazards. */
const HOUSEHOLDS:Record<HouseholdKey,{lang:string;langTag:string;msg:string;trEn:string;trBm:string;fields:[string,string,'reported'|'unknown'][]}>={
 A:{lang:'Mandarin',langTag:'zh',
  msg:'我们家里有三个人被困，水越来越高，我妈妈不能走路，请快来帮我们。',
  trEn:'Three people are trapped at home. The water is rising. My mother cannot walk. Please help us quickly.',
  trBm:'Tiga orang terperangkap di rumah. Paras air semakin meningkat. Ibu saya tidak boleh berjalan. Tolong datang membantu kami.',
  fields:[['People reported trapped','3','reported'],['Reported hazard','Rising water','reported'],['Mobility assistance','Mother unable to walk','reported'],['Injuries','Unknown','unknown'],['Actual water depth','Unknown','unknown']]},
 B:{lang:'Tamil',langTag:'ta',
  msg:'எங்கள் வீட்டின் மேல் தளத்தில் இரண்டு பேர் சிக்கியுள்ளனர். தண்ணீர் எவ்வளவு ஆழம் என்று தெரியவில்லை. உதவி வேண்டும்.',
  trEn:'Two people are trapped on the upper floor of our house. We do not know how deep the water is. We need help.',
  trBm:'Dua orang terperangkat di tingkat atas rumah kami. Kami tidak tahu sedalam mana air itu. Kami perlukan bantuan.',
  fields:[['People reported trapped upstairs','2','reported'],['Reported hazard','Unknown','unknown'],['Reported water depth','Unknown','unknown'],['Injuries','Unknown','unknown']]},
 C:{lang:'Bahasa Melayu',langTag:'ms',
  msg:'Ada empat orang dalam rumah ini. Air sudah masuk sampai ke dalam rumah. Kami perlukan bantuan evakuasi.',
  trEn:'There are four people in this house. Water has already entered the house. We need evacuation assistance.',
  trBm:'Terdapat empat orang di dalam rumah ini. Air telah masuk ke dalam rumah. Kami perlukan bantuan evakuasi.',
  fields:[['People requesting evacuation','4','reported'],['Reported hazard','Water entering house','reported'],['Injuries','Unknown','unknown'],['Mobility constraints','Unknown','unknown']]},
 D:{lang:'English',langTag:'en',
  msg:"I'm stuck near some shops, I think. The water is up to my knees and rising. I don't know the street name — I'm not from here.",
  trEn:'Caller is stuck near a row of shops. Water at reported knee height and rising. Street name unknown — caller is a visitor.',
  trBm:'Pemanggil terperangkap berhampiran deretan kedai. Air dilaporkan setinggi lutut dan semakin meningkat. Nama jalan tidak diketahui — pemanggil bukan penduduk setempat.',
  fields:[['Affected people reported','1','reported'],['Location clues','Near shops — incomplete','reported'],['Exact location','Unknown — needs clarification','unknown'],['Reported hazard','Knee-high rising water','reported']]}
}

const CHIP_SUMMARIES:Record<UiLanguage,Record<HouseholdKey,string>>={
 en:{A:'Mandarin — family trapped, mother cannot walk',B:'Tamil — two people trapped upstairs',C:'Bahasa Melayu — four residents need evacuation',D:'English — visitor, location unclear'},
 ms:{A:'Mandarin — keluarga terperangkap, ibu tidak boleh berjalan',B:'Tamil — dua orang terperangkat di tingkat atas',C:'Bahasa Melayu — empat penduduk mohon evakuasi',D:'English — pelawat, lokasi tidak jelas'},
 zh:{A:'华语 — 一家被困，母亲无法行走',B:'泰米尔语 — 两人被困楼上',C:'马来语 — 四位居民请求疏散',D:'英语 — 访客，位置不明'},
 ta:{A:'மாண்டரின் — குடும்பம் சிக்கியுள்ளது, தாய் நடக்க முடியாது',B:'தமிழ் — இரண்டு பேர் மேல் தளத்தில் சிக்கியுள்ளனர்',C:'மலாய் — நான்கு பேர் வெளியேற்றம் கோருகிறார்கள்',D:'ஆங்கிலம் — வருகையாளர், இருப்பிடம் தெளிவில்லை'}
}

function Tag({kind,label}:{kind:'reported'|'unknown'|'review';label:string}){
 return <span className={'tl-tag tl-tag-'+kind}>{label}</span>
}

function depthDescription(w:number,t:(key:string)=>string):string{
 if(w<=0.01)return t('landingDepthDry')
 if(w<=0.35)return t('landingDepthAnkle')
 if(w<=0.65)return t('landingDepthKnee')
 if(w<=1.1)return t('landingDepthWaist')
 if(w<=1.7)return t('landingDepthChest')
 if(w<=2.4)return t('landingDepthHead')
 return t('landingDepthAbove')
}

type WxMode='sunny'|'cloudy'|'rain'|'storm'|'night'

/* Illustrative isometric neighbourhood — canvas simulation, no WebGL dependency, reduced-motion aware. */
function TwinScene({selected,onSelect}:{selected:HouseholdKey|null;onSelect:(key:HouseholdKey)=>void}){
 const {t,i18n}=useTranslation()
 const canvasRef=useRef<HTMLCanvasElement>(null)
 const wrapRef=useRef<HTMLDivElement>(null)
 const [water,setWater]=useState(1.2)
 const [weather,setWeather]=useState<WxMode>('rain')
 const stateRef=useRef({water:1.2,weather:'rain' as WxMode,selected:null as HouseholdKey|null})
 const onSelectRef=useRef(onSelect)
 stateRef.current.water=water
 stateRef.current.weather=weather
 stateRef.current.selected=selected
 onSelectRef.current=onSelect
 const [depthLabel,setLabel]=useState('')
 useEffect(()=>{setLabel(depthDescription(water,t))},[water,t])

 useEffect(()=>{
  const canvasRefCurrent=canvasRef.current
  const wrapRefCurrent=wrapRef.current
  if(!canvasRefCurrent||!wrapRefCurrent)return
  const canvas:HTMLCanvasElement=canvasRefCurrent
  const wrap:HTMLDivElement=wrapRefCurrent
  const ctxNonNull=canvas.getContext('2d')
  if(!ctxNonNull)return
  const ctx:CanvasRenderingContext2D=ctxNonNull
  const reduced=window.matchMedia('(prefers-reduced-motion: reduce)').matches
  let W=0,H=0,s=7,zs=10.5,cx=0,cy=0,raf=0,last=performance.now(),visible=true
  let waterPath:Path2D|null=null
  let litPts:[number,number][]=[]
  let lampPts:[number,number,number,number][]=[]
  let flash=0,nextFlash=4
  const GROUND=22
  const RIVER={a:-22,b:-13}
  const ROAD_H={a:-4,b:0}
  const ROAD_V={a:3,b:7}
  const WX:Record<WxMode,{top:number[];bot:number[];ov:number[];rain:number;clouds:number;sun:boolean;night:boolean;flashWx:boolean}>={
   sunny:{top:[46,111,167],bot:[196,228,245],ov:[255,214,130,0.05],rain:0,clouds:2,sun:true,night:false,flashWx:false},
   cloudy:{top:[78,97,117],bot:[166,186,203],ov:[140,160,180,0.12],rain:0,clouds:6,sun:false,night:false,flashWx:false},
   rain:{top:[38,54,71],bot:[92,115,135],ov:[30,48,70,0.20],rain:130,clouds:6,sun:false,night:false,flashWx:false},
   storm:{top:[20,30,43],bot:[57,72,90],ov:[10,18,32,0.30],rain:200,clouds:8,sun:false,night:false,flashWx:true},
   night:{top:[4,10,20],bot:[14,32,51],ov:[4,10,24,0.42],rain:0,clouds:2,sun:false,night:true,flashWx:false}
  }
  const cur={top:[38,54,71],bot:[92,115,135],ov:[30,48,70,0.2]}
  const drops:{x:number;y:number;l:number;v:number}[]=[]
  const stars:{x:number;y:number;r:number;tw:number}[]=[]
  const clouds:{x:number;y:number;r:number;spd:number}[]=[]
  const lerp=(a:number,b:number,f:number)=>a+(b-a)*f
  const lerp3=(a:number[],b:number[],f:number)=>[lerp(a[0],b[0],f),lerp(a[1],b[1],f),lerp(a[2],b[2],f)]
  const rgba=(c:number[],a:number)=>'rgba('+Math.round(c[0])+','+Math.round(c[1])+','+Math.round(c[2])+','+a+')'
  const seeded=(n:number)=>{const x=Math.sin(n*127.1+311.7)*43758.5453;return x-Math.floor(x)}
  const P=(x:number,y:number,z:number):[number,number]=>[cx+(x-y)*s,cy+(x+y)*s*0.5-z*zs]
  const poly=(pts:[number,number][])=>{ctx.beginPath();for(let i=0;i<pts.length;i++){if(i)ctx.lineTo(pts[i][0],pts[i][1]);else ctx.moveTo(pts[i][0],pts[i][1])}ctx.closePath()}
  const fillPoly=(pts:[number,number][],col:string)=>{poly(pts);ctx.fillStyle=col;ctx.fill()}
  function hull(pts:[number,number][]):[number,number][]{
   if(pts.length<4)return pts.slice()
   const p=pts.slice().sort((a,b)=>a[0]-b[0]||a[1]-b[1])
   const cross=(o:[number,number],a:[number,number],b:[number,number])=>(a[0]-o[0])*(b[1]-o[1])-(a[1]-o[1])*(b[0]-o[0])
   const lo:[number,number][]=[]
   const up:[number,number][]=[]
   for(let i=0;i<p.length;i++){while(lo.length>=2&&cross(lo[lo.length-2],lo[lo.length-1],p[i])<=0)lo.pop();lo.push(p[i])}
   for(let i=p.length-1;i>=0;i--){while(up.length>=2&&cross(up[up.length-2],up[up.length-1],p[i])<=0)up.pop();up.push(p[i])}
   lo.pop();up.pop()
   return lo.concat(up.length?up:[])
  }
  const pathFrom=(pts:[number,number][])=>{const path=new Path2D();for(let i=0;i<pts.length;i++){if(i)path.lineTo(pts[i][0],pts[i][1]);else path.moveTo(pts[i][0],pts[i][1])}path.closePath();return path}
  function drawBox(x0:number,y0:number,x1:number,y1:number,z0:number,h:number,c:{t:string;l:string;r:string}){
   const zb=z0,zt=z0+h
   const top=[P(x0,y0,zt),P(x1,y0,zt),P(x1,y1,zt),P(x0,y1,zt)]
   const left=[P(x0,y1,zb),P(x1,y1,zb),P(x1,y1,zt),P(x0,y1,zt)]
   const right=[P(x1,y0,zb),P(x1,y1,zb),P(x1,y1,zt),P(x1,y0,zt)]
   fillPoly(left,c.l);fillPoly(right,c.r);fillPoly(top,c.t)
   return{pts:top.concat(left).concat(right) as [number,number][]}
  }
  function roofX(x0:number,y0:number,x1:number,y1:number,zb:number,rh:number,cs:string,cg:string):[number,number][]{
   const ov=0.35,xa=x0-ov,xb=x1+ov,ya=y0-ov,yb=y1+ov,yc=(y0+y1)/2,zr=zb+rh
   const slope=[P(xa,yb,zb),P(xb,yb,zb),P(xb,yc,zr),P(xa,yc,zr)]
   const gable=[P(xb,ya,zb),P(xb,yb,zb),P(xb,yc,zr)]
   fillPoly(slope,cs);fillPoly(gable,cg)
   ctx.strokeStyle='rgba(255,255,255,0.10)';ctx.lineWidth=1
   ctx.beginPath();ctx.moveTo(P(xa,yc,zr)[0],P(xa,yc,zr)[1]);ctx.lineTo(P(xb,yc,zr)[0],P(xb,yc,zr)[1]);ctx.stroke()
   return slope.concat(gable) as [number,number][]
  }
  function roofY(x0:number,y0:number,x1:number,y1:number,zb:number,rh:number,cs:string,cg:string):[number,number][]{
   const ov=0.35,xa=x0-ov,xb=x1+ov,ya=y0-ov,yb=y1+ov,xc=(x0+x1)/2,zr=zb+rh
   const slope=[P(xb,ya,zb),P(xb,yb,zb),P(xc,yb,zr),P(xc,ya,zr)]
   const gable=[P(xa,yb,zb),P(xb,yb,zb),P(xc,yb,zr)]
   fillPoly(slope,cs);fillPoly(gable,cg)
   return slope.concat(gable) as [number,number][]
  }
  let y1f=0
  const nightGlass='#101F2E'
  function winOnY1(xa:number,xb:number,za:number,zb:number,col:string){
   const q=[P(xa,y1f,za),P(xb,y1f,za),P(xb,y1f,zb),P(xa,y1f,zb)]
   fillPoly(q,col)
   if(WX[stateRef.current.weather].night&&col!==nightGlass)litPts.push([(q[0][0]+q[2][0])/2,(q[0][1]+q[2][1])/2])
  }
  function winOnX1(ya:number,yb:number,za:number,zb:number,col:string,x1v:number){
   const q=[P(x1v,ya,za),P(x1v,yb,za),P(x1v,yb,zb),P(x1v,ya,zb)]
   fillPoly(q,col)
   if(WX[stateRef.current.weather].night&&col!==nightGlass)litPts.push([(q[0][0]+q[2][0])/2,(q[0][1]+q[2][1])/2])
  }
  function glassCol(seedIdx:number){
   if(!WX[stateRef.current.weather].night)return nightGlass
   return seeded(seedIdx)>0.34?'#FFD489':nightGlass
  }
  type Ent={type:'kampung'|'terrace'|'bungalow'|'hall'|'shop'|'car';x0:number;y0:number;x1:number;y1:number;hh?:HouseholdKey;depth:number;center:[number,number];topZ:number}
  function paintKampung(b:Ent,idx:number):[number,number][]{
   const pts:[number,number][]=[]
   ctx.strokeStyle='#5E4530';ctx.lineWidth=Math.max(2,s*0.22)
   const inset=0.5,legH=1.6
   ;[[b.x0+inset,b.y0+inset],[b.x1-inset,b.y0+inset],[b.x1-inset,b.y1-inset],[b.x0+inset,b.y1-inset]].forEach(c=>{
    const a=P(c[0],c[1],0),z=P(c[0],c[1],legH)
    ctx.beginPath();ctx.moveTo(a[0],a[1]);ctx.lineTo(z[0],z[1]);ctx.stroke()
    pts.push(a,z)
   })
   const slab=drawBox(b.x0,b.y0,b.x1,b.y1,legH-0.12,0.26,{t:'#8A6B4A',l:'#7A5C3E',r:'#6B4E33'});pts.push(...slab.pts)
   const walls=drawBox(b.x0+0.15,b.y0+0.15,b.x1-0.15,b.y1-0.15,legH+0.1,1.65,{t:'#E2D0A8',l:'#D3BC8D',r:'#B79C6E'});pts.push(...walls.pts)
   y1f=b.y1-0.149
   const wy0=legH+0.55,wy1=legH+1.15,L=lerp
   winOnY1(L(b.x0,b.x1,0.22),L(b.x0,b.x1,0.38),wy0,wy1,glassCol(idx*3+1))
   winOnY1(L(b.x0,b.x1,0.62),L(b.x0,b.x1,0.78),wy0,wy1,glassCol(idx*3+2))
   winOnY1(L(b.x0,b.x1,0.44),L(b.x0,b.x1,0.56),legH+0.12,legH+0.95,'#3D2E1E')
   winOnX1(L(b.y0,b.y1,0.3),L(b.y0,b.y1,0.7),wy0,wy1,glassCol(idx*3+3),b.x1-0.149)
   pts.push(...roofX(b.x0,b.y0,b.x1,b.y1,legH+1.75,1.7,'#A8573B','#7E3E2A'))
   return pts
  }
  function paintTerrace(b:Ent,idx:number):[number,number][]{
   const pts:[number,number][]=[]
   const walls=drawBox(b.x0,b.y0,b.x1,b.y1,0,4.6,{t:'#E4D9C2',l:'#D6C9AC',r:'#B8AB8D'});pts.push(...walls.pts)
   y1f=b.y1+0.001
   const r1a=1.15,r1b=1.85,r2a=2.85,r2b=3.55,L=lerp
   winOnY1(L(b.x0,b.x1,0.2),L(b.x0,b.x1,0.42),r1a,r1b,glassCol(idx*5+1))
   winOnY1(L(b.x0,b.x1,0.58),L(b.x0,b.x1,0.8),r1a,r1b,glassCol(idx*5+2))
   winOnY1(L(b.x0,b.x1,0.2),L(b.x0,b.x1,0.42),r2a,r2b,glassCol(idx*5+3))
   winOnY1(L(b.x0,b.x1,0.58),L(b.x0,b.x1,0.8),r2a,r2b,glassCol(idx*5+4))
   winOnY1(L(b.x0,b.x1,0.44),L(b.x0,b.x1,0.56),0.15,1.0,'#2E3A46')
   winOnX1(L(b.y0,b.y1,0.3),L(b.y0,b.y1,0.7),r2a,r2b,glassCol(idx*5+5),b.x1+0.001)
   pts.push(...roofY(b.x0,b.y0,b.x1,b.y1,4.6,1.5,'#9C4F35','#7E3E2A'))
   return pts
  }
  function paintBungalow(b:Ent,idx:number):[number,number][]{
   const pts:[number,number][]=[]
   const walls=drawBox(b.x0,b.y0,b.x1,b.y1,0,3.1,{t:'#E9DEC8',l:'#DBCFAF',r:'#C0B393'});pts.push(...walls.pts)
   y1f=b.y1+0.001
   const L=lerp
   winOnY1(L(b.x0,b.x1,0.15),L(b.x0,b.x1,0.35),1.5,2.25,glassCol(idx*4+1))
   winOnY1(L(b.x0,b.x1,0.65),L(b.x0,b.x1,0.85),1.5,2.25,glassCol(idx*4+2))
   winOnY1(L(b.x0,b.x1,0.44),L(b.x0,b.x1,0.56),0.15,1.05,'#33404D')
   winOnX1(L(b.y0,b.y1,0.3),L(b.y0,b.y1,0.7),1.5,2.25,glassCol(idx*4+3),b.x1+0.001)
   pts.push(...roofY(b.x0,b.y0,b.x1,b.y1,3.1,1.5,'#8C5B3F','#6E452F'))
   return pts
  }
  function paintHall(b:Ent,idx:number):[number,number][]{
   const pts:[number,number][]=[]
   const walls=drawBox(b.x0,b.y0,b.x1,b.y1,0,4.2,{t:'#D3CBAF',l:'#C4BBA0',r:'#A69D82'});pts.push(...walls.pts)
   y1f=b.y1+0.001
   const L=lerp
   for(let i=0;i<4;i++){
    winOnY1(L(b.x0+0.6,b.x1-0.6,i/4),L(b.x0+0.6,b.x1-0.6,(i+0.72)/4),1.6,2.5,glassCol(idx*6+i+1))
   }
   winOnY1(L(b.x0,b.x1,0.44),L(b.x0,b.x1,0.56),0.15,1.15,'#2B3742')
   winOnX1(L(b.y0,b.y1,0.3),L(b.y0,b.y1,0.7),1.6,2.5,glassCol(idx*6+6),b.x1+0.001)
   pts.push(...roofX(b.x0,b.y0,b.x1,b.y1,4.2,2.4,'#5E6B66','#49544F'))
   return pts
  }
  function paintShop(b:Ent,idx:number):[number,number][]{
   const pts:[number,number][]=[]
   const walls=drawBox(b.x0,b.y0,b.x1,b.y1,0,5.2,{t:'#CFC0A4',l:'#C0B193',r:'#A29272'});pts.push(...walls.pts)
   y1f=b.y1+0.001
   ctx.strokeStyle='#8A7B62';ctx.lineWidth=Math.max(1.5,s*0.12)
   ;[b.x0+0.4,(b.x0+b.x1)/2,b.x1-0.4].forEach(px=>{
    const a=P(px,b.y1-0.05,0),z=P(px,b.y1-0.05,2.4)
    ctx.beginPath();ctx.moveTo(a[0],a[1]);ctx.lineTo(z[0],z[1]);ctx.stroke()
    pts.push(a,z)
   })
   const L=lerp
   winOnY1(L(b.x0,b.x1,0.12),L(b.x0,b.x1,0.44),0.3,1.7,glassCol(idx*4+1))
   winOnY1(L(b.x0,b.x1,0.56),L(b.x0,b.x1,0.88),0.3,1.7,glassCol(idx*4+2))
   winOnY1(L(b.x0,b.x1,0.2),L(b.x0,b.x1,0.42),3.0,3.9,glassCol(idx*4+3))
   winOnY1(L(b.x0,b.x1,0.58),L(b.x0,b.x1,0.8),3.0,3.9,glassCol(idx*4+4))
   const par=drawBox(b.x0-0.15,b.y0-0.15,b.x1+0.15,b.y1+0.15,5.2,0.5,{t:'#B4A586',l:'#A5967A',r:'#8B7D62'});pts.push(...par.pts)
   return pts
  }
  function paintCar(b:Ent):[number,number][]{
   const pts:[number,number][]=[]
   const body=drawBox(b.x0,b.y0,b.x1,b.y1,0.18,0.95,{t:'#B9C4CF',l:'#9AA7B4',r:'#7E8B98'});pts.push(...body.pts)
   const cab=drawBox(lerp(b.x0,b.x1,0.18),lerp(b.y0,b.y1,0.12),lerp(b.x0,b.x1,0.62),lerp(b.y0,b.y1,0.88),1.13,0.62,{t:'#CBD5DE',l:'#A7B4C1',r:'#8C99A6'});pts.push(...cab.pts)
   return pts
  }
  function paintPalm(x:number,y:number,idx:number):[number,number][]{
   const pts:[number,number][]=[]
   const h=6.5+seeded(idx*7)*2.5,lean=(seeded(idx*13)-0.5)*2.2
   const base=P(x,y,0),top=P(x+lean*0.4,y+lean*0.3,h)
   ctx.strokeStyle='#6B5233';ctx.lineWidth=Math.max(2,s*0.24);ctx.lineCap='round'
   ctx.beginPath();ctx.moveTo(base[0],base[1])
   ctx.quadraticCurveTo((base[0]+top[0])/2+lean*s*0.3,(base[1]+top[1])/2,top[0],top[1]);ctx.stroke()
   pts.push([base[0]-s*0.3,base[1]],[base[0]+s*0.3,base[1]],[top[0],top[1]])
   ctx.strokeStyle='#2E7D4F';ctx.lineWidth=Math.max(2,s*0.2)
   for(let i=0;i<6;i++){
    const ang=-Math.PI+(Math.PI*i/5)+seeded(idx*17+i)*0.35
    const ex=top[0]+Math.cos(ang)*s*2.6,ey=top[1]+Math.sin(ang)*s+s*0.7
    const mx=top[0]+Math.cos(ang)*s*1.5,my=top[1]+Math.sin(ang)*s*0.9-s*0.35
    ctx.beginPath();ctx.moveTo(top[0],top[1]);ctx.quadraticCurveTo(mx,my,ex,ey);ctx.stroke()
    pts.push([ex,ey])
   }
   ctx.fillStyle='#5E4526'
   ctx.beginPath();ctx.arc(top[0],top[1]+s*0.2,s*0.16,0,7);ctx.fill()
   return pts
  }
  function paintRainTree(x:number,y:number,idx:number):[number,number][]{
   const pts:[number,number][]=[]
   const base=P(x,y,0),top=P(x,y,3.2)
   ctx.strokeStyle='#5E4A33';ctx.lineWidth=Math.max(3,s*0.4);ctx.lineCap='round'
   ctx.beginPath();ctx.moveTo(base[0],base[1]);ctx.lineTo(top[0],top[1]);ctx.stroke()
   pts.push([base[0]-s*0.5,base[1]],[base[0]+s*0.5,base[1]],[top[0],top[1]])
   const r=s*3.1,shades=['#2F6B46','#28593B','#357A50']
   for(let i=0;i<3;i++){
    const ox=(seeded(idx*23+i)-0.5)*r*1.4,oy=(seeded(idx*29+i)-0.5)*r*0.8
    ctx.fillStyle=shades[i]
    ctx.beginPath();ctx.arc(top[0]+ox,top[1]-r*0.4+oy,r*(0.72+seeded(idx*31+i)*0.3),0,7);ctx.fill()
    pts.push([top[0]+ox-r,top[1]-r*0.4+oy-r],[top[0]+ox+r,top[1]-r*0.4+oy+r])
   }
   return pts
  }
  function paintLight(x:number,y:number,dirX:number,dirY:number):[number,number][]{
   const pts:[number,number][]=[]
   const base=P(x,y,0),top=P(x,y,6.2)
   ctx.strokeStyle='#7C8B99';ctx.lineWidth=Math.max(1.6,s*0.14);ctx.lineCap='round'
   ctx.beginPath();ctx.moveTo(base[0],base[1]);ctx.lineTo(top[0],top[1]);ctx.stroke()
   const armEnd=P(x+dirX*1.2,y+dirY*1.2,5.9)
   ctx.beginPath();ctx.moveTo(top[0],top[1]);ctx.quadraticCurveTo((top[0]+armEnd[0])/2,top[1]-s*0.5,armEnd[0],armEnd[1]);ctx.stroke()
   ctx.fillStyle=WX[stateRef.current.weather].night?'#FFE2A1':'#E8EEF4'
   ctx.beginPath();ctx.arc(armEnd[0],armEnd[1],Math.max(2,s*0.24),0,7);ctx.fill()
   if(WX[stateRef.current.weather].night)lampPts.push([armEnd[0],armEnd[1],x+dirX*1.2,y+dirY*1.2])
   pts.push([base[0]-s*0.3,base[1]],[base[0]+s*0.3,base[1]],[armEnd[0],armEnd[1]-s*0.3])
   return pts
  }
  function paintBridge():[number,number][]{
   const pts:[number,number][]=[]
   const yA=-22.6,yB=-12.4,xA=2.4,xB=7.6
   const p1=drawBox(xA+0.5,-19.5,xB-0.5,-18.5,0,1.0,{t:'#8D949C',l:'#7D848C',r:'#6B727A'});pts.push(...p1.pts)
   const p2=drawBox(xA+0.5,-16.5,xB-0.5,-15.5,0,1.0,{t:'#8D949C',l:'#7D848C',r:'#6B727A'});pts.push(...p2.pts)
   const deck=drawBox(xA,yA,xB,yB,1.0,0.55,{t:'#A8B0B8',l:'#98A0A8',r:'#858D95'});pts.push(...deck.pts)
   const road=drawBox(xA+0.5,yA+0.3,xB-0.5,yB-0.3,1.56,0.06,{t:'#39434E',l:'#39434E',r:'#39434E'});pts.push(...road.pts)
   const r1=drawBox(xA,yA,xA+0.22,yB,1.55,0.55,{t:'#C2C9D1',l:'#AFB6BE',r:'#9BA2AA'});pts.push(...r1.pts)
   const r2=drawBox(xB-0.22,yA,xB,yB,1.55,0.55,{t:'#C2C9D1',l:'#AFB6BE',r:'#9BA2AA'});pts.push(...r2.pts)
   return pts
  }
  function paintBoat(x:number,y:number,w:number){
   const bob=reduced?0:Math.sin(performance.now()/600)*0.05
   const zz=w+0.12+bob
   fillPoly([[x-2.1,y,zz+0.15],[x-1.5,y-0.85,zz+0.3],[x+1.5,y-0.85,zz+0.3],[x+2.1,y,zz+0.15],[x+1.5,y+0.85,zz+0.3],[x-1.5,y+0.85,zz+0.3]].map(p=>P(p[0],p[1],p[2])),'#C24A3F')
   fillPoly([[x-1.5,y-0.6,zz+0.32],[x+1.4,y-0.6,zz+0.32],[x+1.4,y+0.6,zz+0.32],[x-1.5,y+0.6,zz+0.32]].map(p=>P(p[0],p[1],p[2])),'#2B3742')
   fillPoly([[x-0.2,y-0.55,zz+0.55],[x+0.2,y-0.55,zz+0.55],[x+0.2,y+0.55,zz+0.55],[x-0.2,y+0.55,zz+0.55]].map(p=>P(p[0],p[1],p[2])),'#8A5A3B')
   drawBox(x-2.5,y-0.3,x-2.15,y+0.3,zz+0.1,0.5,{t:'#222E3A',l:'#1A242E',r:'#141C24'})
  }
  function paintMarker(x:number,y:number,z:number,label:string,i:number,isSelected:boolean){
   const pt=P(x,y,z)
   const bob=reduced?0:Math.sin(performance.now()/500+i*1.3)*2.5
   const px=pt[0],py=pt[1]+bob
   ctx.strokeStyle='rgba(7,21,37,0.85)';ctx.lineWidth=2
   ctx.beginPath();ctx.moveTo(px,py-2);ctx.lineTo(px,py-14);ctx.stroke()
   if(isSelected){
    const pr=12.5+(reduced?0:Math.sin(performance.now()/300)*2.2)
    ctx.strokeStyle='rgba(56,189,248,0.85)';ctx.lineWidth=2
    ctx.beginPath();ctx.arc(px,py-22,pr+4.5,0,7);ctx.stroke()
   }
   ctx.fillStyle=isSelected?'#7DD3FC':'#38BDF8'
   ctx.strokeStyle='rgba(7,21,37,0.9)'
   ctx.beginPath();ctx.arc(px,py-22,isSelected?12.5:9.5,0,7);ctx.fill();ctx.stroke()
   ctx.fillStyle='#071525';ctx.font='800 10px -apple-system,BlinkMacSystemFont,Segoe UI,Roboto,sans-serif'
   ctx.textAlign='center';ctx.textBaseline='middle'
   ctx.fillText(label,px,py-21.5)
   ctx.fillStyle=isSelected?'#7DD3FC':'#38BDF8'
   ctx.beginPath();ctx.arc(px,py-2,2.4,0,7);ctx.fill()
  }
  const entities:Ent[]=[
   {type:'kampung',x0:-19,y0:4,x1:-11,y1:11,hh:'A',depth:0,center:[0,0],topZ:4.6},
   {type:'kampung',x0:-19,y0:-11,x1:-11,y1:-5.5,depth:0,center:[0,0],topZ:4.6},
   {type:'terrace',x0:8,y0:3,x1:11,y1:8,depth:0,center:[0,0],topZ:6.4},
   {type:'terrace',x0:11,y0:3,x1:14,y1:8,hh:'B',depth:0,center:[0,0],topZ:6.4},
   {type:'terrace',x0:14,y0:3,x1:17,y1:8,depth:0,center:[0,0],topZ:6.4},
   {type:'terrace',x0:17,y0:3,x1:20,y1:8,depth:0,center:[0,0],topZ:6.4},
   {type:'bungalow',x0:-4,y0:6,x1:2,y1:13,hh:'C',depth:0,center:[0,0],topZ:4.8},
   {type:'hall',x0:8,y0:-11,x1:18,y1:-5,depth:0,center:[0,0],topZ:7},
   {type:'shop',x0:-7,y0:-11,x1:-2,y1:-5,hh:'D',depth:0,center:[0,0],topZ:6},
   {type:'car',x0:-14,y0:-3.4,x1:-10.5,y1:-1.6,depth:0,center:[0,0],topZ:2}
  ]
  entities.forEach(e=>{
   e.depth=(e.x0+e.x1)/2+(e.y0+e.y1)/2
   e.center=[(e.x0+e.x1)/2,(e.y0+e.y1)/2]
  })
  entities.sort((a,b)=>a.depth-b.depth)
  const bridgeDepth=5+(-17.5)
  type Decor={type:'palm'|'raintree'|'light';x:number;y:number;dx?:number;dy?:number;idx:number;depth:number}
  const decor:Decor[]=[]
  ;[[-15,14.5],[-7,16],[20.5,14.5],[12,12],[19,2],[-21,2],[1,-8],[10,1.5]].forEach((p,i)=>decor.push({type:'palm',x:p[0],y:p[1],idx:i,depth:p[0]+p[1]}))
  ;[[-13,1.5],[21,-8]].forEach((p,i)=>decor.push({type:'raintree',x:p[0],y:p[1],idx:i,depth:p[0]+p[1]}))
  ;[[-16,0.9,0,-1],[-8,0.9,0,-1],[0,0.9,0,-1],[8,0.9,0,-1],[16,0.9,0,-1],[7.9,-8,-1,0],[7.9,6,-1,0]].forEach((p,i)=>decor.push({type:'light',x:p[0],y:p[1],dx:p[2],dy:p[3],idx:i,depth:p[0]+p[1]}))
  const all:{e?:Ent;d?:Decor;depth:number}[]=[]
  entities.forEach(e=>all.push({e,depth:e.depth}))
  decor.forEach(d=>all.push({d,depth:d.depth}))
  all.sort((a,b)=>a.depth-b.depth)
  const hhHits:{x:number;y:number;id:HouseholdKey}[]=[]
  const groundDiamond=(z:number)=>[P(-GROUND,-GROUND,z),P(GROUND,-GROUND,z),P(GROUND,GROUND,z),P(-GROUND,GROUND,z)]
  function drawDashes(){
   ctx.fillStyle='rgba(230,240,250,0.30)'
   for(let x=-21;x<21;x+=2.4){
    if(x>ROAD_V.a-1.6&&x<ROAD_V.b)continue
    fillPoly([P(x,-2.1,0),P(x+1.2,-2.1,0),P(x+1.2,-1.9,0),P(x,-1.9,0)],ctx.fillStyle)
   }
   for(let y=-21;y<21;y+=2.4){
    if(y>ROAD_H.a-1.6&&y<ROAD_H.b)continue
    fillPoly([P(4.9,y,0),P(5.1,y,0),P(5.1,y+1.2,0),P(4.9,y+1.2,0)],ctx.fillStyle)
   }
  }
  function render(dt:number){
   const st=stateRef.current
   const tgt=WX[st.weather]
   const f=reduced?1:Math.min(1,dt*3.2)
   cur.top=lerp3(cur.top,tgt.top,f)
   cur.bot=lerp3(cur.bot,tgt.bot,f)
   cur.ov=lerp3(cur.ov.slice(0,3),tgt.ov.slice(0,3),f)
   litPts=[];lampPts=[]
   const sky=ctx.createLinearGradient(0,0,0,H)
   sky.addColorStop(0,rgba(cur.top,1));sky.addColorStop(1,rgba(cur.bot,1))
   ctx.fillStyle=sky;ctx.fillRect(0,0,W,H)
   if(tgt.night){
    stars.forEach(star=>{
     const a=reduced?0.5:0.35+0.3*Math.sin(performance.now()/1200+star.tw)
     ctx.fillStyle='rgba(226,238,250,'+a.toFixed(2)+')'
     ctx.fillRect(star.x,star.y,star.r,star.r)
    })
    const mg=ctx.createRadialGradient(W*0.72,H*0.16,4,W*0.72,H*0.16,s*6)
    mg.addColorStop(0,'rgba(240,244,255,0.95)');mg.addColorStop(0.35,'rgba(220,232,250,0.28)');mg.addColorStop(1,'rgba(220,232,250,0)')
    ctx.fillStyle=mg;ctx.beginPath();ctx.arc(W*0.72,H*0.16,s*6,0,7);ctx.fill()
    ctx.fillStyle='#EDF2FA';ctx.beginPath();ctx.arc(W*0.72,H*0.16,s*1.5,0,7);ctx.fill()
    ctx.fillStyle=rgba(cur.top,1);ctx.beginPath();ctx.arc(W*0.72-s*0.9,H*0.16-s*0.5,s*1.3,0,7);ctx.fill()
   }else if(tgt.sun){
    const sg=ctx.createRadialGradient(W*0.3,H*0.15,4,W*0.3,H*0.15,s*8)
    sg.addColorStop(0,'rgba(255,236,180,0.9)');sg.addColorStop(0.4,'rgba(255,214,130,0.25)');sg.addColorStop(1,'rgba(255,214,130,0)')
    ctx.fillStyle=sg;ctx.beginPath();ctx.arc(W*0.3,H*0.15,s*8,0,7);ctx.fill()
    ctx.fillStyle='#FFF3D6';ctx.beginPath();ctx.arc(W*0.3,H*0.15,s*1.6,0,7);ctx.fill()
   }
   clouds.forEach(c=>{
    if(!reduced){c.x+=c.spd*dt*10;if(c.x>W+120)c.x=-160}
    const alpha=tgt.night?0.10:(st.weather==='storm'?0.34:st.weather==='rain'?0.26:0.20)
    const col=tgt.night?'170,190,215':(st.weather==='storm'?'52,64,80':st.weather==='rain'?'88,104,122':'235,242,250')
    ctx.fillStyle='rgba('+col+','+alpha+')'
    ctx.beginPath();ctx.ellipse(c.x,c.y,c.r*1.7,c.r*0.62,0,0,7);ctx.fill()
    ctx.beginPath();ctx.ellipse(c.x+c.r*0.9,c.y+c.r*0.22,c.r*1.1,c.r*0.5,0,0,7);ctx.fill()
   })
   fillPoly(groundDiamond(0),'#1E3A2C')
   ctx.fillStyle='rgba(46,84,60,0.35)'
   ;[[-16,14,4],[10,11,3.4],[-2,15,3],[18,-1.5,2.6],[-9,-2,2.2]].forEach(p=>{
    const c=P(p[0],p[1],0)
    ctx.beginPath();ctx.ellipse(c[0],c[1],p[2]*s,p[2]*s*0.5,0,0,7);ctx.fill()
   })
   fillPoly([P(-GROUND,RIVER.a,0),P(GROUND,RIVER.a,0),P(GROUND,RIVER.b,0),P(-GROUND,RIVER.b,0)],'#0E3542')
   fillPoly([P(-GROUND,ROAD_H.a,0),P(GROUND,ROAD_H.a,0),P(GROUND,ROAD_H.b,0),P(-GROUND,ROAD_H.b,0)],'#2A3644')
   fillPoly([P(ROAD_V.a,-GROUND,0),P(ROAD_V.b,-GROUND,0),P(ROAD_V.b,GROUND,0),P(ROAD_V.a,GROUND,0)],'#2A3644')
   drawDashes()
   const w=st.water
   if(w>0.02){
    waterPath=pathFrom(groundDiamond(w))
    const wa=Math.min(0.46,0.24+w*0.06)
    ctx.fillStyle='rgba(56,189,248,'+wa.toFixed(2)+')';ctx.fill(waterPath)
    const wg=ctx.createLinearGradient(0,cy-22*s-w*zs,0,cy+22*s)
    wg.addColorStop(0,'rgba(125,211,252,0.12)');wg.addColorStop(1,'rgba(14,90,140,0.18)')
    ctx.fillStyle=wg;ctx.fill(waterPath)
    ctx.strokeStyle='rgba(125,211,252,0.55)';ctx.lineWidth=1.4
    ctx.stroke(waterPath)
    if(!reduced){
     ctx.save();ctx.clip(waterPath)
     ctx.strokeStyle='rgba(220,240,255,0.10)';ctx.lineWidth=1.2
     const ph=performance.now()/700
     for(let row=0;row<9;row++){
      ctx.beginPath()
      for(let xx=-GROUND;xx<=GROUND;xx+=2){
       const pt=P(xx,-GROUND+(row+0.5)*(2*GROUND/9),w)
       const yy=pt[1]+Math.sin(xx*0.55+ph+row)*2.2
       if(xx===-GROUND)ctx.moveTo(pt[0],yy);else ctx.lineTo(pt[0],yy)
      }
      ctx.stroke()
     }
     ctx.restore()
    }
   }else waterPath=null
   let bridgeDone=false
   const maybeBridge=(depth:number)=>{
    if(!bridgeDone&&depth>bridgeDepth){
     const sil=pathFrom(hull(paintBridge()))
     if(waterPath&&w>0.02){
      ctx.save();ctx.clip(waterPath);ctx.clip(sil)
      ctx.fillStyle='rgba(9,60,104,0.5)';ctx.fillRect(0,0,W,H)
      ctx.restore()
     }
     bridgeDone=true
    }
   }
   hhHits.length=0
   all.forEach((item,i)=>{
    maybeBridge(item.depth)
    let sil:Path2D|null=null
    if(item.e){
     const e=item.e
     if(e.type==='kampung')sil=pathFrom(hull(paintKampung(e,i)))
     else if(e.type==='terrace')sil=pathFrom(hull(paintTerrace(e,i)))
     else if(e.type==='bungalow')sil=pathFrom(hull(paintBungalow(e,i)))
     else if(e.type==='hall')sil=pathFrom(hull(paintHall(e,i)))
     else if(e.type==='shop')sil=pathFrom(hull(paintShop(e,i)))
     else if(e.type==='car')sil=pathFrom(hull(paintCar(e)))
    }else if(item.d){
     const d=item.d
     if(d.type==='palm')sil=pathFrom(hull(paintPalm(d.x,d.y,d.idx)))
     else if(d.type==='raintree')sil=pathFrom(hull(paintRainTree(d.x,d.y,d.idx)))
     else if(d.type==='light'&&d.dx!==undefined&&d.dy!==undefined)paintLight(d.x,d.y,d.dx,d.dy)
    }
    if(sil&&waterPath&&w>0.02){
     ctx.save();ctx.clip(waterPath);ctx.clip(sil)
     ctx.fillStyle='rgba(9,60,104,0.5)';ctx.fillRect(0,0,W,H)
     ctx.restore()
    }
   })
   maybeBridge(Infinity)
   if(w>=0.8)paintBoat(-8,6.5,w)
   entities.forEach((e,i)=>{
    if(!e.hh)return
    paintMarker(e.center[0],e.center[1],e.topZ+0.8,e.hh,i,e.hh===st.selected)
    const pt=P(e.center[0],e.center[1],e.topZ+0.8)
    hhHits.push({x:pt[0],y:pt[1]-22,id:e.hh})
   })
   ctx.fillStyle=rgba(cur.ov,tgt.ov[3])
   ctx.fillRect(0,0,W,H)
   if(tgt.night){
    litPts.forEach(p=>{
     ctx.save()
     ctx.shadowColor='rgba(255,201,107,0.9)';ctx.shadowBlur=8
     ctx.fillStyle='rgba(255,220,150,0.95)'
     ctx.fillRect(p[0]-2,p[1]-1.5,4,3)
     ctx.restore()
    })
    lampPts.forEach(p=>{
     const g=ctx.createRadialGradient(p[0],p[1],2,p[0],p[1],s*3.2)
     g.addColorStop(0,'rgba(255,205,120,0.55)');g.addColorStop(1,'rgba(255,205,120,0)')
     ctx.fillStyle=g;ctx.beginPath();ctx.arc(p[0],p[1],s*3.2,0,7);ctx.fill()
     const pool=P(p[2],p[3],0)
     const pg=ctx.createRadialGradient(pool[0],pool[1],2,pool[0],pool[1],s*2.4)
     pg.addColorStop(0,'rgba(255,205,120,0.20)');pg.addColorStop(1,'rgba(255,205,120,0)')
     ctx.fillStyle=pg;ctx.beginPath();ctx.ellipse(pool[0],pool[1],s*2.4,s*1.2,0,0,7);ctx.fill()
    })
   }
   if(tgt.flashWx&&!reduced){
    if(flash>0.01){
     ctx.fillStyle='rgba(255,255,255,'+(flash*0.10).toFixed(3)+')'
     ctx.fillRect(0,0,W,H)
     flash*=Math.pow(0.02,dt)
    }else{
     nextFlash-=dt
     if(nextFlash<=0){flash=1;nextFlash=6+Math.random()*5}
    }
   }
   if(tgt.rain>0&&!reduced){
    while(drops.length<tgt.rain)drops.push({x:Math.random()*W*1.2-W*0.1,y:Math.random()*H,l:8+Math.random()*10,v:260+Math.random()*220})
    while(drops.length>tgt.rain)drops.pop()
    ctx.strokeStyle='rgba(165,205,240,0.34)';ctx.lineWidth=1
    ctx.beginPath()
    drops.forEach(d=>{
     d.y+=d.v*dt;d.x-=d.v*dt*0.12
     if(d.y>H){d.y=-20;d.x=Math.random()*W*1.2-W*0.1}
     ctx.moveTo(d.x,d.y);ctx.lineTo(d.x-d.l*0.12,d.y+d.l)
    })
    ctx.stroke()
   }
   const vg=ctx.createRadialGradient(W/2,H*0.52,H*0.42,W/2,H*0.52,H*0.95)
   vg.addColorStop(0,'rgba(3,8,16,0)');vg.addColorStop(1,'rgba(3,8,16,0.42)')
   ctx.fillStyle=vg;ctx.fillRect(0,0,W,H)
  }
  function resize(){
   const rect=wrap.getBoundingClientRect()
   const dpr=Math.min(2,window.devicePixelRatio||1)
   W=Math.max(280,Math.round(rect.width))
   H=Math.round(W*0.75)
   canvas.width=Math.round(W*dpr);canvas.height=Math.round(H*dpr)
   canvas.style.height='auto'
   ctx.setTransform(dpr,0,0,dpr,0,0)
   s=W/98;zs=s*1.5
   cx=W/2;cy=H*0.60
   stars.length=0
   for(let i=0;i<70;i++)stars.push({x:Math.random()*W,y:Math.random()*H*0.4,r:Math.random()<0.2?1.6:1,tw:Math.random()*6})
   clouds.length=0
   for(let i=0;i<8;i++)clouds.push({x:Math.random()*W,y:H*(0.06+Math.random()*0.2),r:s*(1.6+Math.random()*2.2),spd:(2+Math.random()*4)*(Math.random()<0.5?-1:1)*0.4})
   if(reduced)render(0.016)
  }
  const onMove=(ev:PointerEvent)=>{
   const rect=canvas.getBoundingClientRect()
   const mx=ev.clientX-rect.left,my=ev.clientY-rect.top
   canvas.style.cursor=hhHits.some(h=>{const dx=mx-h.x,dy=my-h.y;return dx*dx+dy*dy<=900})?'pointer':'default'
  }
  const onClick=(ev:MouseEvent)=>{
   const rect=canvas.getBoundingClientRect()
   const mx=ev.clientX-rect.left,my=ev.clientY-rect.top
   const hit=hhHits.find(h=>{const dx=mx-h.x,dy=my-h.y;return dx*dx+dy*dy<=900})
   if(hit)onSelectRef.current(hit.id)
  }
  const ro='ResizeObserver' in window?new ResizeObserver(()=>resize()):null
  ro?.observe(wrap)
  const io='IntersectionObserver' in window?new IntersectionObserver(entries=>{visible=entries[0].isIntersecting},{threshold:0.02}):null
  io?.observe(canvas)
  window.addEventListener('resize',resize)
  canvas.addEventListener('pointermove',onMove)
  canvas.addEventListener('click',onClick)
  resize()
  const loop=(ts:number)=>{
   raf=requestAnimationFrame(loop)
   const dt=Math.min(0.05,(ts-last)/1000||0.016)
   last=ts
   if(!visible||document.hidden)return
   render(dt)
  }
  if(reduced)render(0.016)
  else{last=performance.now();raf=requestAnimationFrame(loop)}
  return()=>{
   cancelAnimationFrame(raf)
   ro?.disconnect();io?.disconnect()
   window.removeEventListener('resize',resize)
   canvas.removeEventListener('pointermove',onMove)
   canvas.removeEventListener('click',onClick)
  }
 },[])

 const waterPresets=[0,0.3,0.5,1,1.2,1.5,2,3]
 const ui=(i18n.resolvedLanguage||'en') as UiLanguage
 const wxIcon=(wx:WxMode)=>wx==='sunny'?Sun:wx==='cloudy'?Cloudy:wx==='rain'?CloudRain:wx==='storm'?CloudRain:Moon
 return <div className="tl-scene-card">
  <div className="tl-scene-head">
   <span className="tl-scene-title">{t('landingSceneCommunity')} <span>— {t('landingSceneCommunityNote')}</span></span>
   <span className="tl-sim-badge">{t('landingSimBadge')}</span>
  </div>
  <div className="tl-canvas-wrap" ref={wrapRef}>
   <canvas ref={canvasRef} aria-hidden="true"/>
  </div>
  <p className="tl-scene-caption"><Info size={14} aria-hidden="true"/>{t('landingSceneCaption')}</p>
  <div className="tl-legend" aria-label={t('landingHouseholdLegend')}>
   {(['A','B','C','D'] as HouseholdKey[]).map(hh=>
    <button type="button" key={hh} className={'tl-chip'+(selected===hh?' on':'')} aria-pressed={selected===hh} onClick={()=>onSelect(hh)}>
     <b>{hh}</b> {CHIP_SUMMARIES[ui][hh]}
    </button>)}
  </div>
  <div className="tl-controls">
   <div className="tl-ctrl-row">
    <div className="tl-ctrl-label"><span>{t('landingWater')}</span><span className="tl-water-val">{water.toFixed(1)} m</span></div>
    <input type="range" min={0} max={3} step={0.1} value={water} aria-label={t('landingWater')} onChange={e=>setWater(parseFloat(e.target.value))}/>
    <div className="tl-chip-row">
     {waterPresets.map(v=>
      <button type="button" key={v} className={'tl-chip'+(Math.abs(water-v)<0.051?' on':'')} aria-pressed={Math.abs(water-v)<0.051} onClick={()=>setWater(v)}>
       {v===0?t('landingDry'):v.toFixed(1)+' m'}
      </button>)}
    </div>
    <p className="tl-depth-desc">{depthLabel}</p>
   </div>
   <div className="tl-ctrl-row">
    <div className="tl-ctrl-label"><span>{t('landingAtmosphere')}</span></div>
    <div className="tl-chip-row">
     {(['sunny','cloudy','rain','storm','night'] as WxMode[]).map(wx=>{
      const Icon=wxIcon(wx)
      return <button type="button" key={wx} className={'tl-chip'+(weather===wx?' on':'')} aria-pressed={weather===wx} onClick={()=>setWeather(wx)}>
       <Icon size={13} aria-hidden="true"/>{t('landingWx'+wx[0].toUpperCase()+wx.slice(1))}
      </button>
     })}
    </div>
   </div>
  </div>
  <p className="tl-disclaimer"><ShieldAlert size={14} aria-hidden="true"/>{t('landingDisclaimer')}</p>
 </div>
}

const PIPE_STAGES=[1,2,3,4,5] as const

function stageContent(stage:number,t:(key:string)=>string){
 if(stage===1)return <p>{t('landingStage1P')}</p>
 if(stage===2)return <p>{t('landingStage2P')}</p>
 if(stage===3)return <div>
  {[['landingFieldEmergencyType','Flood'],['landingFieldTrapped','3'],['landingFieldHazard',t('landingRisingWater')],['landingFieldMobility',t('landingMotherWalking')]].map(([key,value])=>
   <div className="tl-field-row" key={key}><span>{t(key)}</span><span className="tl-fv">{value} <Tag kind="reported" label={t('landingFieldReported')}/></span></div>)}
  {['landingFieldInjuries','landingFieldDepth'].map(key=>
   <div className="tl-field-row" key={key}><span>{t(key)}</span><span className="tl-fv unknown">{t('landingFieldUnknown')} <Tag kind="unknown" label={t('landingFieldUnknown')}/></span></div>)}
  <p className="tl-review-note">{t('landingReviewNote')}</p>
 </div>
 if(stage===4)return <div>
  <p>{t('landingMissingIntro')}</p>
  <div className="tl-clarify"><strong>{t('landingClarifyTitle')}</strong>
   <ul>{[1,2,3].map(i=><li key={i}>{t('landingClarify'+i)}</li>)}</ul>
  </div>
 </div>
 return <div>
  <div className="tl-field-row"><span>{t('landingReviewFlagLabel')}</span><span className="tl-fv"><Tag kind="reported" label={t('landingReviewFlag')}/></span></div>
  <div className="tl-field-row"><span>{t('landingReviewStatusLabel')}</span><span className="tl-fv unknown">{t('landingReviewStatus')} <Tag kind="review" label={t('landingTagReview')}/></span></div>
  <p className="tl-review-note">{t('landingReviewNote2')}</p>
 </div>
}

function PipelineDemo(){
 const {t}=useTranslation()
 const [on,setOn]=useState<number[]>([])
 const timers=useRef<number[]>([])
 const clearTimers=()=>{timers.current.forEach(id=>window.clearTimeout(id));timers.current=[]}
 useEffect(()=>clearTimers,[])
 const run=()=>{
  clearTimers()
  if(window.matchMedia('(prefers-reduced-motion: reduce)').matches){setOn([1,2,3,4,5]);return}
  setOn([])
  PIPE_STAGES.forEach(stage=>{
   timers.current.push(window.setTimeout(()=>setOn(cur=>cur.includes(stage)?cur:[...cur,stage]),420+stage*620))
  })
 }
 const reset=()=>{clearTimers();setOn([])}
 return <div className="tl-pipe-card">
  <div className="tl-pipe-controls">
   <button type="button" className="tl-btn tl-btn-primary" onClick={run}><Play size={14} aria-hidden="true"/>{t('landingRunDemo')}</button>
   <button type="button" className="tl-btn tl-btn-ghost" onClick={reset}><RotateCcw size={14} aria-hidden="true"/>{t('landingResetDemo')}</button>
   <span className="tl-pipe-note">{t('landingRunsLocally')}</span>
  </div>
  <div aria-live="polite">
   {PIPE_STAGES.map(stage=>
    <div className={'tl-stage'+(on.includes(stage)?' on':'')} key={stage}>
     <div className="tl-stage-dot">{stage}</div>
     <div className="tl-stage-body">
      <h4>{t('landingStage'+stage+'T')}</h4>
      {on.includes(stage)
       ?<div className="tl-stage-content">{stageContent(stage,t)}</div>
       :<span className="tl-pending">{t('landingStagePending')}</span>}
     </div>
    </div>)}
  </div>
 </div>
}

const LANG_CARDS:{label:string;langTag?:string;desc:string;sample:string}[]=[
 {label:'BM',desc:'landingLangBMDesc',sample:'landingSampleBM'},
 {label:'EN',desc:'landingLangENDesc',sample:'landingSampleEN'},
 {label:'中文',langTag:'zh',desc:'landingLangZHDesc',sample:'landingSampleZH'},
 {label:'தமிழ்',langTag:'ta',desc:'landingLangTADesc',sample:'landingSampleTA'}
]

export function LandingOverview(){
 const {t}=useTranslation()
 const [selected,setSelected]=useState<HouseholdKey|null>(null)
 const fixture=selected?HOUSEHOLDS[selected]:null
 const revealRef=useRef<HTMLDivElement>(null)
 useEffect(()=>{
  const els=revealRef.current?.querySelectorAll('.tl-reveal')
  if(!els||!els.length||!('IntersectionObserver' in window))return
  const ro=new IntersectionObserver(entries=>{
   entries.forEach(entry=>{if(entry.isIntersecting){entry.target.classList.add('in');ro.unobserve(entry.target)}})
  },{threshold:0.12})
  els.forEach(el=>ro.observe(el))
  return()=>ro.disconnect()
 },[])
 const barriers=[
  [Languages,'landingBarrierLanguages'],[Activity,'landingBarrierStress'],[Globe,'landingBarrierConnectivity'],
  [BatteryLow,'landingBarrierBattery'],[MapPin,'landingBarrierLocation'],[Accessibility,'landingBarrierMobility'],
  [FileText,'landingBarrierInfo'],[CloudRain,'landingBarrierWarnings']
 ] as const
 const modules=[
  [Layers,'M01','landingM01T','landingM01P'],[CloudSun,'M02','landingM02T','landingM02P'],
  [Mic,'M03','landingM03T','landingM03P'],[ShieldAlert,'M04','landingM04T','landingM04P'],
  [Cpu,'M05','landingM05T','landingM05P'],[Database,'M06','landingM06T','landingM06P'],
  [BatteryLow,'M07','landingM07T','landingM07P'],[Sparkles,'M08','landingM08T','landingM08P']
 ] as const
 const responsibilities=[
  [Phone,'landingResp1T','landingResp1P'],[Shield,'landingResp2T','landingResp2P'],[Waves,'landingResp3T','landingResp3P'],
  [FileText,'landingResp4T','landingResp4P'],[Users,'landingResp5T','landingResp5P'],[Lock,'landingResp6T','landingResp6P']
 ] as const
 const journey=[
  [CloudSun,'landingJourneyAnticipate','landingAnticipateP'],[Mic,'landingJourneyCommunicate','landingCommunicateP'],
  [Cpu,'landingJourneyUnderstand','landingUnderstandP'],[Users,'landingJourneyCoordinate','landingCoordinateP']
 ] as const
 return <div className="twin-landing" ref={revealRef}>
  <section className="tl-hero">
   <div className="tl-hero-grid">
    <div>
     <span className="tl-eyebrow">{t('landingEyebrow')}</span>
     <h1 className="tl-h1">{t('landingTitleLead')} <span className="tl-grad">{t('landingTitleAccent')}</span></h1>
     <p className="tl-sub">{t('landingSub')}</p>
     <div className="tl-ctas">
      <Link className="tl-btn tl-btn-primary" to="/">{t('landingLaunch')}</Link>
      <a className="tl-btn tl-btn-ghost" href="#tl-journey">{t('landingExploreJourney')}</a>
     </div>
     <div className="tl-trust-row">
      <a className="tl-chip" href="#tl-languages">{t('landingChipLanguages')}<ArrowUpRight size={12} aria-hidden="true"/></a>
      <a className="tl-chip" href="#tl-modules">{t('landingChipWeather')}<ArrowUpRight size={12} aria-hidden="true"/></a>
      <a className="tl-chip" href="#tl-responsibility">{t('landingChipAI')}<ArrowUpRight size={12} aria-hidden="true"/></a>
     </div>
    </div>
    <TwinScene selected={selected} onSelect={setSelected}/>
   </div>
  </section>

  {fixture&&<div className="tl-hh-panel" aria-live="polite">
   <div className="tl-hh-head"><span className="tl-hh-title">{t('landingHouseholdTag')} {selected} · {fixture.lang}</span><Tag kind="reported" label={t('landingFixtureTag')}/></div>
   <p className="tl-hh-msg" lang={fixture.langTag}>“{fixture.msg}”</p>
   <p className="tl-hh-tr"><span className="tl-lang-pill">EN</span>{fixture.trEn}</p>
   <p className="tl-hh-tr"><span className="tl-lang-pill">MS</span>{fixture.trBm}</p>
   <div className="tl-hh-fields">
    {fixture.fields.map(([label,value,kind])=>
     <div className="tl-field-row" key={label}>
      <span>{label}</span>
      <span className={'tl-fv'+(kind==='unknown'?' unknown':'')}>{value} <Tag kind={kind} label={kind==='unknown'?t('landingFieldUnknown'):t('landingFieldReported')}/></span>
     </div>)}
   </div>
   <p className="tl-demo-note">{t('landingDemoNote')}</p>
  </div>}

  <section className="tl-section tl-alt" id="tl-problem">
   <div className="tl-section-head tl-reveal">
    <span className="tl-eyebrow">{t('landingProblemKicker')}</span>
    <h2>{t('landingProblemTitle')}</h2>
    <p>{t('landingProblemSub')}</p>
   </div>
   <div className="tl-problem-grid">
    <div className="tl-barriers tl-reveal" role="list">
     {barriers.map(([Icon,key])=><div className="tl-barrier" role="listitem" key={key}><Icon size={16} aria-hidden="true"/>{t(key)}</div>)}
    </div>
    <div className="tl-origin tl-reveal">
     <div className="tl-origin-kicker"><Info size={14} aria-hidden="true"/>{t('landingOriginKicker')}</div>
     <p><em>{t('landingOriginQuote')}</em></p>
     <p>{t('landingOriginBody')}</p>
    </div>
   </div>
  </section>

  <section className="tl-section" id="tl-journey">
   <div className="tl-section-head tl-reveal">
    <span className="tl-eyebrow">{t('landingJourneyKicker')}</span>
    <h2>{t('landingJourneyTitle')}</h2>
    <p>{t('landingJourneySub')}</p>
   </div>
   <div className="tl-grid-4">
    {journey.map(([Icon,title,body],i)=>
     <div className="tl-card tl-reveal" key={title}>
      <span className="tl-num">{String(i+1).padStart(2,'0')}</span>
      <div className="tl-icon"><Icon size={22} aria-hidden="true"/></div>
      <h3>{t(title)}</h3>
      <p>{t(body)}</p>
     </div>)}
   </div>
  </section>

  <section className="tl-section tl-alt" id="tl-modules">
   <div className="tl-section-head tl-reveal">
    <span className="tl-eyebrow">{t('landingModulesKicker')}</span>
    <h2>{t('landingModulesTitle')}</h2>
    <p>{t('landingModulesSub')}</p>
   </div>
   <div className="tl-grid-4">
    {modules.map(([Icon,code,title,body])=>
     <div className="tl-card tl-reveal" key={code}>
      <div className="tl-card-top"><div className="tl-icon"><Icon size={20} aria-hidden="true"/></div><span className="tl-code">{code}</span></div>
      <h3>{t(title)}</h3>
      <p>{t(body)}</p>
     </div>)}
   </div>
  </section>

  <section className="tl-section" id="tl-intelligence">
   <div className="tl-section-head tl-reveal">
    <span className="tl-eyebrow">{t('landingIntelKicker')}</span>
    <h2>{t('landingIntelTitle')}</h2>
    <p>{t('landingIntelSub')}</p>
   </div>
   <div className="tl-intel-grid">
    <div className="tl-msg-card tl-reveal">
     <div className="tl-msg-head"><span>{t('landingHouseholdTag')} A · Mandarin</span><Tag kind="reported" label={t('landingFixtureTag')}/></div>
     <div className="tl-fixture-banner"><Info size={15} aria-hidden="true"/>{t('landingFixtureBanner')}</div>
     <div className="tl-msg-body">
      <div className="tl-msg-block">
       <div className="tl-lbl">{t('landingOriginalLbl')}</div>
       <p className="tl-msg-quote" lang="zh">“{HOUSEHOLDS.A.msg}”</p>
      </div>
      <div className="tl-msg-block">
       <div className="tl-lbl">{t('landingTranslationsLbl')}</div>
       <p className="tl-hh-tr"><span className="tl-lang-pill">EN</span>{HOUSEHOLDS.A.trEn}</p>
       <p className="tl-hh-tr"><span className="tl-lang-pill">MS</span>{HOUSEHOLDS.A.trBm}</p>
      </div>
      <div className="tl-msg-block">
       <div className="tl-lbl">{t('landingProvenanceLbl')}</div>
       <p className="tl-hh-tr">{t('landingProvenanceBody')}</p>
      </div>
     </div>
    </div>
    <div className="tl-reveal"><PipelineDemo/></div>
   </div>
  </section>

  <section className="tl-section tl-alt" id="tl-languages">
   <div className="tl-section-head tl-reveal">
    <span className="tl-eyebrow">{t('landingLangsKicker')}</span>
    <h2>{t('landingLangsTitle')}</h2>
    <p>{t('landingLangsSub')}</p>
   </div>
   <div className="tl-grid-4">
    {LANG_CARDS.map(card=>
     <div className="tl-card tl-lang-card tl-reveal" key={card.label}>
      <div className="tl-lang-big" lang={card.langTag}>{card.label}</div>
      <p>{t(card.desc)}</p>
      <div className="tl-lang-sample"><b>{t('landingSampleLabel')}</b> {t(card.sample)}</div>
     </div>)}
   </div>
   <p className="tl-lang-note tl-reveal"><Shield size={16} aria-hidden="true"/>{t('landingLangNote')}</p>
  </section>

  <section className="tl-section" id="tl-responsibility">
   <div className="tl-section-head tl-reveal">
    <span className="tl-eyebrow">{t('landingRespKicker')}</span>
    <h2>{t('landingRespTitle')}</h2>
    <p>{t('landingRespSub')}</p>
   </div>
   <div className="tl-grid-3">
    {responsibilities.map(([Icon,title,body])=>
     <div className="tl-card tl-resp-card tl-reveal" key={title}>
      <div className="tl-icon"><Icon size={20} aria-hidden="true"/></div>
      <div><h3>{t(title)}</h3><p>{t(body)}</p></div>
     </div>)}
   </div>
  </section>

  <section className="tl-section tl-alt tl-cta" id="tl-cta">
   <div className="tl-cta-box tl-reveal">
    <span className="tl-eyebrow tl-center">{t('landingCtaKicker')}</span>
    <h2>{t('landingCtaTitle')}</h2>
    <p>{t('landingCtaSub')}</p>
    <div className="tl-ctas tl-center-row">
     <Link className="tl-btn tl-btn-primary" to="/">{t('landingCtaPrototype')}</Link>
     <Link className="tl-btn tl-btn-ghost" to="/demo">{t('landingCtaDemo')}</Link>
    </div>
    <p className="tl-cta-note">{t('landingCtaNote')}</p>
   </div>
  </section>

  <footer className="tl-footer">
   <div className="tl-sos-banner">
    <div className="tl-phone-ic"><Phone size={22} aria-hidden="true"/></div>
    <div><b>{t('landingFooter999T')}</b><span>{t('landingFooter999P')}</span></div>
   </div>
   <div className="tl-footer-legal">
    <span>{t('landingFooterLegal')}</span>
    <span>{t('landingFooterWeather')}</span>
   </div>
  </footer>
 </div>
}
