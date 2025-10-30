import React, { useRef } from 'react';
import { Canvas, useFrame, extend } from '@react-three/fiber';
import { shaderMaterial } from '@react-three/drei';
import * as THREE from 'three';
import fragmentShader from '../shaders/nebula.frag'; // your external shader

// ✨ Define a minimal vertex shader directly in JS (required)
const vertexShader = `
  void main() {
    gl_Position = vec4(position, 1.0);
  }
`;

// 🧠 Create shader material using the external frag shader
const NebulaMaterial = shaderMaterial(
  { uTime: 0, uResolution: new THREE.Vector2() },
  vertexShader,
  fragmentShader
);

extend({ NebulaMaterial });

const Nebula = () => {
  const materialRef = useRef();
  useFrame(({ clock, size }) => {
    if (materialRef.current) {
      materialRef.current.uTime = clock.getElapsedTime();
      materialRef.current.uResolution.set(size.width, size.height);
    }
  });

  return (
    <mesh>
      <planeGeometry args={[2, 2]} />
      <nebulaMaterial ref={materialRef} />
    </mesh>
  );
};

const NebulaBackground = () => (
  <Canvas
    className="absolute inset-0 z-[-1]"
    orthographic
    camera={{ zoom: 1, position: [0, 0, 1] }}
  >
    <Nebula />
  </Canvas>
);

export default NebulaBackground;
