import { useTexture } from '@react-three/drei'
import React, { useRef } from 'react'
import * as THREE from "three"
import f1 from "./assets/f1.png"
import f2 from "./assets/bgimg.png"
import { useFrame } from '@react-three/fiber'
import { Bloom } from '@react-three/postprocessing'

const Round = () => {
    let tex=useTexture(f2)
    let cyl=useRef(null)
    useFrame((state,delta)=>{
      cyl.current.rotation.y+=delta;

    })
    
  return (
    <group  rotation={[0.6,-1.3,0.3]}>
    <mesh ref={cyl}>
        <cylinderGeometry args={[1,1,1,60,60,true]}/>
       <meshStandardMaterial map={tex}  transparent side={THREE.DoubleSide}/>
    </mesh>
    </group>
  )
}

export default Round
