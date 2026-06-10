import React from 'react'
import "./style.css";
import { Canvas } from '@react-three/fiber';
import { OrbitControls } from '@react-three/drei';
import * as THREE from "three";
import Round from './Round';
import { Bloom, EffectComposer } from '@react-three/postprocessing';
const App = () => {
  return (
    <div>

      <Canvas camera={{ fov: 30 }}>
        <OrbitControls />
       <ambientLight intensity={2} />
        <Round />
        <EffectComposer>
          <Bloom

  intensity={2}
  luminanceThreshold={0}
  luminanceSmoothing={0}
/>
        </EffectComposer>


      </Canvas>
    </div>
  )
}

export default App
