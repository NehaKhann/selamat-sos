import { Canvas } from '@react-three/fiber'
import { Link } from 'react-router-dom'
import { ArrowUpRight, ExternalLink, House, PackageCheck, ShieldAlert, Waves } from 'lucide-react'
import { Call999, Notice } from './shared'

function Model({ kind }: {kind:'kit'|'shelter'|'road'}) {
 if(kind==='kit')return <group>
  <mesh position={[0,.35,0]} castShadow><boxGeometry args={[1.4,.7,.9]}/><meshStandardMaterial color="#b88240"/></mesh>
  <mesh position={[0,.77,0]}><boxGeometry args={[.72,.08,.08]}/><meshStandardMaterial color="#654b21"/></mesh>
  <mesh position={[-.48,.8,0]}><cylinderGeometry args={[.05,.05,.16,12]}/><meshStandardMaterial color="#654b21"/></mesh>
  <mesh position={[.5,.78,.08]}><cylinderGeometry args={[.17,.17,.48,20]}/><meshStandardMaterial color="#6ba9d6"/></mesh>
  <mesh position={[.5,1.04,.08]}><cylinderGeometry args={[.06,.06,.1,12]}/><meshStandardMaterial color="#d5e6f4"/></mesh>
  <mesh position={[-.38,.43,.47]}><boxGeometry args={[.23,.27,.04]}/><meshStandardMaterial color="#f8f5ed"/></mesh>
  <mesh position={[-.38,.43,.5]}><boxGeometry args={[.06,.19,.02]}/><meshStandardMaterial color="#b7423c"/></mesh>
  <mesh position={[-.38,.43,.51]}><boxGeometry args={[.19,.06,.02]}/><meshStandardMaterial color="#b7423c"/></mesh>
 </group>
 if(kind==='shelter')return <group>
  <mesh position={[0,.12,0]}><boxGeometry args={[3,.16,2.4]}/><meshStandardMaterial color="#4a9ca5" transparent opacity={.78}/></mesh>
  <mesh position={[0,.43,0]}><boxGeometry args={[2.5,.42,1.9]}/><meshStandardMaterial color="#78966a"/></mesh>
  <mesh position={[0,1.18,0]} castShadow><boxGeometry args={[1.5,1.05,1.35]}/><meshStandardMaterial color="#f0dfc0"/></mesh>
  <mesh position={[0,1.9,0]} rotation={[0,Math.PI/4,0]} castShadow><coneGeometry args={[1.18,.82,4]}/><meshStandardMaterial color="#a95745"/></mesh>
  <mesh position={[0,1.05,.69]}><boxGeometry args={[.27,.57,.035]}/><meshStandardMaterial color="#53697b"/></mesh>
  <mesh position={[.47,1.34,.69]}><boxGeometry args={[.38,.32,.035]}/><meshStandardMaterial color="#9ac7df"/></mesh>
 </group>
 return <group>
  <mesh position={[0,.03,0]}><boxGeometry args={[3.5,.12,1.3]}/><meshStandardMaterial color="#424951"/></mesh>
  <mesh position={[0,.13,1.03]}><boxGeometry args={[3.5,.18,1.25]}/><meshStandardMaterial color="#4a9ca5" transparent opacity={.7}/></mesh>
  <mesh position={[-.65,.32,-.1]} castShadow><boxGeometry args={[.92,.38,.5]}/><meshStandardMaterial color="#d69c48"/></mesh>
  <mesh position={[-.65,.52,-.1]}><boxGeometry args={[.48,.18,.48]}/><meshStandardMaterial color="#d69c48"/></mesh>
  {[-1,.0].map(x=><mesh key={x} position={[x-.65,.12,-.34]} rotation={[Math.PI/2,0,0]}><cylinderGeometry args={[.13,.13,.09,16]}/><meshStandardMaterial color="#28323a"/></mesh>)}
  <mesh position={[.9,.52,-.1]} rotation={[0,0,-.15]}><boxGeometry args={[.1,.78,.12]}/><meshStandardMaterial color="#d65d48"/></mesh>
  <mesh position={[.9,.84,-.1]}><boxGeometry args={[.9,.12,.14]}/><meshStandardMaterial color="#f0c85a"/></mesh>
  <mesh position={[1.18,.91,-.02]}><boxGeometry args={[.12,.12,.04]}/><meshStandardMaterial color="#fff4d4"/></mesh>
 </group>
}

function ModelCard({kind,label}:{kind:'kit'|'shelter'|'road';label:string}){
 return <div className="flood-education-model" role="img" aria-label={label}>
  <Canvas aria-hidden="true" dpr={[1,1.5]} shadows camera={{position:[4,3.2,5],fov:39}}>
   <ambientLight intensity={1.5}/><directionalLight position={[4,7,5]} intensity={2} castShadow/>
   <Model kind={kind}/><mesh rotation={[-Math.PI/2,0,0]} position={[0,-.08,0]}><planeGeometry args={[5,4]}/><meshStandardMaterial color="#d8e2e6"/></mesh>
  </Canvas>
 </div>
}

const lessons=[
 {kind:'kit' as const,icon:PackageCheck,title:'Prepare before flooding',model:'Illustration of a flood-ready kit with water, a first-aid box and supplies.',points:[
  'Follow MET Malaysia, JPS and local authority updates. Know your local evacuation route and a safe destination on higher ground.',
  'Keep drinking water, essential medicines, a torch, charged phone and power bank, documents, and supplies for children, older adults and pets together.',
  'Move important items and electrical equipment higher only while it is safe. Make a family communication plan.'
 ]},
 {kind:'shelter' as const,icon:ArrowUpRight,title:'Act during a flood',model:'Illustration of a home with a raised dry shelter above floodwater.',points:[
  'If authorities tell you to evacuate, leave promptly and follow their route. If evacuation is unsafe or not possible, follow local instructions and move to a safer higher level.',
  'Never walk, swim or drive through floodwater. Do not enter flooded roads, tunnels or bridges, and never go around a barrier.',
  'If trapped, call 999 when you can and signal for help. Avoid basements and do not enter a closed attic where rising water could trap you.'
 ]},
 {kind:'road' as const,icon:House,title:'Return carefully afterward',model:'Illustration of a vehicle stopped before a flood barrier and water-covered road.',points:[
  'Wait for local authorities to say it is safe before returning. Floodwater can hide damaged roads, debris, contamination and electrical hazards.',
  'Do not touch wet electrical equipment or enter a damaged building until it has been checked. Keep children away from floodwater.',
  'Use generators and fuel-burning equipment outdoors, away from doors and windows. Wear sturdy protective gear during cleanup.'
 ]}
]

export function FloodSafety(){
 return <div className="flood-education stack">
  <Notice/>
  <header className="flood-education-hero">
   <span className="flood-education-eyebrow"><Waves size={17} aria-hidden="true"/> RESPONDER FLOOD SAFETY GUIDE</span>
   <h1>Flood safety</h1>
   <p>Practical reminders to prepare, respond and recover. Follow current instructions from Malaysian authorities for your location.</p>
   <div className="actions"><Call999/><Link className="button secondary" to="/dispatch/authenticate">Authorized dispatcher sign-in</Link></div>
  </header>
  <div className="flood-education-alert"><ShieldAlert size={20} aria-hidden="true"/><p><strong>Real emergency?</strong> SELAMAT SOS is a fictional training prototype. For a real emergency in Malaysia, use the call button to contact 999 directly.</p></div>
  <section className="flood-education-grid" aria-label="Flood safety steps">
   {lessons.map(({kind,icon:Icon,title,model,points},index)=><article className="flood-education-card" key={kind}>
    <ModelCard kind={kind} label={model}/>
    <div className="flood-education-card-copy"><span className="flood-education-step">0{index+1} - FLOOD SAFETY</span><h2><Icon size={19} aria-hidden="true"/>{title}</h2>
     <ul>{points.map(point=><li key={point}>{point}</li>)}</ul>
    </div>
   </article>)}
  </section>
  <p className="flood-education-model-note">The 3D scenes are illustrative models, not real locations, forecasts, evacuation routes or safety assessments.</p>
  <footer className="flood-education-source"><div><strong>Source and further guidance</strong><p>Safety guidance adapted and summarized for a Malaysian training audience from Ready.gov's flood guidance. Local official instructions take precedence.</p></div>
   <a className="button secondary" href="https://www.ready.gov/floods" target="_blank" rel="noreferrer">Ready.gov Floods <ExternalLink size={16} aria-hidden="true"/></a>
  </footer>
 </div>
}
