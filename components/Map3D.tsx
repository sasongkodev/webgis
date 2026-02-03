'use client'

import React, { useRef, useState } from 'react'
import { Canvas, useFrame, useLoader } from '@react-three/fiber'
import { TextureLoader } from 'three'
import { OrbitControls, PerspectiveCamera, Environment } from '@react-three/drei'
import * as THREE from 'three'

function MapMesh() {
    const meshRef = useRef<THREE.Mesh>(null)
    // Load the map texture. Ensure map.png is in the public folder.
    const texture = useLoader(TextureLoader, '/map.png')

    
    const [targetPosition, setTargetPosition] = useState(new THREE.Vector3(0, 0, 0))

    useFrame(({ clock }) => {
        if (!meshRef.current) return

        const time = clock.getElapsedTime()

    
        const intervalIndex = Math.floor(time / 2)

        

        const seed = intervalIndex * 1337.0; // random seed
        const x = (Math.sin(seed) * 0.5); // Randomish x between -0.5 and 0.5
        const y = (Math.cos(seed) * 0.5); // Randomish y
        const z = (Math.sin(seed * 2) * 0.2);


        meshRef.current.position.lerp(new THREE.Vector3(x, y, z), 0.1)
    })

    return (
        <mesh ref={meshRef}>
            <planeGeometry args={[4, 3]} />
            <meshStandardMaterial map={texture} side={THREE.DoubleSide} transparent />
        </mesh>
    )
}

export default function Map3D() {
    return (
        <div className="w-full h-screen bg-gray-900">
            <Canvas>
                <PerspectiveCamera makeDefault position={[0, 0, 5]} />
                <ambientLight intensity={0.5} />
                <spotLight position={[10, 10, 10]} angle={0.15} penumbra={1} />
                <pointLight position={[-10, -10, -10]} />
                <MapMesh />
                <OrbitControls enableZoom={true} />
                <Environment preset="city" />
            </Canvas>
        </div>
    )
}
