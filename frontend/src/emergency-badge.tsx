import { Canvas } from '@react-three/fiber'

function Nine({x}:{x:number}){
 return <group position={[x,0,.21]}>
  <mesh><torusGeometry args={[.25,.075,12,32]}/><meshStandardMaterial color="#fff7e8" metalness={.18} roughness={.3}/></mesh>
  <mesh position={[.2,-.3,0]}><boxGeometry args={[.13,.42,.14]}/><meshStandardMaterial color="#fff7e8" metalness={.18} roughness={.3}/></mesh>
 </group>
}

export function EmergencyBadge(){
 return <div className="emergency-badge-wrap">
  <div className="emergency-badge-model" role="img" aria-label="Illustrative 3D Malaysian 999 emergency badge">
   <Canvas aria-hidden="true" dpr={[1,1.5]} camera={{position:[0,0,4.8],fov:36}}>
    <ambientLight intensity={1.35}/><directionalLight position={[-3,4,5]} intensity={2}/>
    <group rotation={[0,-.22,-.08]}>
     <mesh rotation={[Math.PI/2,0,0]} position={[0,0,-.09]}><cylinderGeometry args={[1.23,1.23,.28,64]}/><meshStandardMaterial color="#e7c47b" metalness={.65} roughness={.28}/></mesh>
     <mesh rotation={[Math.PI/2,0,0]}><cylinderGeometry args={[1.1,1.1,.22,64]}/><meshStandardMaterial color="#173d75" metalness={.25} roughness={.34}/></mesh>
     <mesh position={[0,.68,.16]}><boxGeometry args={[.42,.08,.08]}/><meshStandardMaterial color="#fff7e8"/></mesh>
     <mesh position={[0,.68,.16]}><boxGeometry args={[.08,.42,.08]}/><meshStandardMaterial color="#fff7e8"/></mesh>
     <Nine x={-.61}/><Nine x={0}/><Nine x={.61}/>
    </group>
   </Canvas>
  </div>
 </div>
}
