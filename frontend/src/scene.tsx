import { Canvas, useThree } from '@react-three/fiber'
import { OrbitControls } from '@react-three/drei/core/OrbitControls'
import { useEffect } from 'react'


function LossListener({fail}:{fail:()=>void}){
 const renderer=useThree(state=>state.gl)
 useEffect(()=>{
  const canvas=renderer.domElement
  canvas.addEventListener('webglcontextlost',fail)
  return ()=>canvas.removeEventListener('webglcontextlost',fail)
 },[renderer,fail])
 return null
}

export default function Scene({depth,quality,weather,fail}:{depth:number;quality:number;weather?:string;fail:()=>void}){
 return <Canvas frameloop="demand" dpr={quality} camera={{position:[17,14,19],fov:40}}>
  <LossListener fail={fail}/>
  <color attach="background" args={[weather==='storm'?'#667888':'#c9e5eb']}/>
  <hemisphereLight intensity={2} groundColor="#759883"/><directionalLight position={[6,12,6]} intensity={2}/>
  <mesh position={[0,-0.25,0]}><boxGeometry args={[24,.5,16]}/><meshStandardMaterial color="#9db293"/></mesh>
  <mesh position={[0,.02,0]}><boxGeometry args={[24,.04,3]}/><meshStandardMaterial color="#57636c"/></mesh>
  {[-7,0,7].flatMap(x=>[-4.5,4.5].map(z=><group key={x+','+z} position={[x,0,z]}>
   <mesh position={[0,1.5,0]}><boxGeometry args={[3.5,3,3]}/><meshStandardMaterial color="#ffe3ae"/></mesh>
   <mesh position={[0,3.65,0]} rotation={[0,Math.PI/4,0]}><coneGeometry args={[3,1.5,4]}/><meshStandardMaterial color="#aa5541"/></mesh>
   <mesh position={[0,1,Math.sign(-z)*1.51]}><boxGeometry args={[.85,2,.05]}/><meshStandardMaterial color="#385a66"/></mesh>
   <mesh position={[2.4,1,0]}><cylinderGeometry args={[.14,.19,2,6]}/><meshStandardMaterial color="#79573c"/></mesh>
   <mesh position={[2.4,2.6,0]}><icosahedronGeometry args={[1.1,0]}/><meshStandardMaterial color="#357966"/></mesh>
  </group>))}
  {!weather&&depth>0&&<mesh position={[0,depth,0]} rotation={[-Math.PI/2,0,0]}><planeGeometry args={[24,16]}/><meshStandardMaterial color="#3197b3" transparent opacity={.72}/></mesh>}
  {weather&&weather!=='dry'&&[-6,0,6].map(x=><mesh key={x} position={[x,7,0]} scale={[2.8,1,1.7]}><icosahedronGeometry args={[1.4,1]}/><meshStandardMaterial color={weather==='storm'?'#536071':'#e3e8eb'}/></mesh>)}
  <OrbitControls makeDefault enableDamping={false} enablePan minDistance={9} maxDistance={42} maxPolarAngle={Math.PI*.46}/>
 </Canvas>
}
