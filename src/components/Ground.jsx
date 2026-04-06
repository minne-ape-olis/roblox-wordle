import { useRef, useEffect, useMemo } from 'react'
import * as THREE from 'three'

const GRID = 24
const STUD_RADIUS = 0.18
const STUD_HEIGHT = 0.08

export default function Ground() {
  const studsRef = useRef()

  const studCount = useMemo(() => GRID * GRID, [])

  useEffect(() => {
    if (!studsRef.current) return
    const dummy = new THREE.Object3D()
    let idx = 0
    for (let x = 0; x < GRID; x++) {
      for (let z = 0; z < GRID; z++) {
        dummy.position.set(
          x - GRID / 2 + 0.5,
          STUD_HEIGHT / 2 + 0.001,
          z - GRID / 2 + 0.5
        )
        dummy.updateMatrix()
        studsRef.current.setMatrixAt(idx, dummy.matrix)
        idx++
      }
    }
    studsRef.current.instanceMatrix.needsUpdate = true
  }, [])

  return (
    <group>
      {/* Main ground plane */}
      <mesh
        rotation={[-Math.PI / 2, 0, 0]}
        position={[0, 0, 0]}
        receiveShadow
      >
        <planeGeometry args={[GRID, GRID]} />
        <meshStandardMaterial color="#4B974B" roughness={0.9} />
      </mesh>

      {/* Studs */}
      <instancedMesh
        ref={studsRef}
        args={[undefined, undefined, studCount]}
        receiveShadow
      >
        <cylinderGeometry args={[STUD_RADIUS, STUD_RADIUS, STUD_HEIGHT, 12]} />
        <meshStandardMaterial color="#5AAE5A" roughness={0.7} />
      </instancedMesh>
    </group>
  )
}
