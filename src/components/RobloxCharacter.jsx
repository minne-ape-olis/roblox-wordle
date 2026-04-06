import { useRef, useEffect } from 'react'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'

const SKIN = '#F5C882'
const SHIRT = '#0066FF'
const PANTS = '#1A4D2E'
const EYES = '#1A1A2E'
const MOUTH = '#C4956A'
const HAMMER_HANDLE = '#8B6914'
const HAMMER_HEAD = '#808080'

export default function RobloxCharacter({ currentGuess, gameStatus, isRevealing }) {
  const groupRef = useRef()
  const rightArmRef = useRef()
  const leftArmRef = useRef()
  const headRef = useRef()
  const prevGuessLen = useRef(0)
  const buildAnim = useRef(-1)
  const celebrateStart = useRef(-1)
  const sadStart = useRef(-1)

  // Detect new letter placement
  useEffect(() => {
    const len = currentGuess.length
    if (len > prevGuessLen.current) {
      buildAnim.current = 0 // Start build animation
    }
    prevGuessLen.current = len
  }, [currentGuess])

  // Celebrate or be sad
  useEffect(() => {
    if (gameStatus === 'won') {
      celebrateStart.current = 0
    } else if (gameStatus === 'lost') {
      sadStart.current = 0
    }
  }, [gameStatus])

  useFrame((state, delta) => {
    const t = state.clock.elapsedTime
    if (!groupRef.current) return

    const rArm = rightArmRef.current
    const lArm = leftArmRef.current
    const head = headRef.current

    // === IDLE ===
    const idleBob = Math.sin(t * 2) * 0.04
    let yOffset = idleBob

    // === BUILD ANIMATION ===
    if (buildAnim.current >= 0 && buildAnim.current < 1) {
      buildAnim.current += delta * 5
      const bt = Math.min(buildAnim.current, 1)
      // Swing arm forward then back
      const swing = Math.sin(bt * Math.PI) * -1.8
      if (rArm) rArm.rotation.x = swing
      if (bt >= 1) buildAnim.current = -1
    } else if (celebrateStart.current < 0 && rArm) {
      // Return arm to idle
      rArm.rotation.x = THREE.MathUtils.lerp(rArm.rotation.x, 0, 0.08)
    }

    // === CELEBRATE ===
    if (celebrateStart.current >= 0) {
      celebrateStart.current += delta
      const ct = celebrateStart.current

      // Jump
      yOffset = Math.abs(Math.sin(ct * 6)) * 0.45

      // Arms up and waving
      if (rArm) {
        rArm.rotation.z = -2.2 + Math.sin(ct * 8) * 0.4
        rArm.rotation.x = 0
      }
      if (lArm) {
        lArm.rotation.z = 2.2 - Math.sin(ct * 8 + 1) * 0.4
      }

      // Head bobbing
      if (head) {
        head.rotation.z = Math.sin(ct * 6) * 0.15
      }

      // Stop after a few seconds (but keep slight animation)
      if (ct > 4) {
        const fade = Math.max(0, 1 - (ct - 4) * 0.5)
        yOffset = Math.abs(Math.sin(ct * 6)) * 0.45 * fade + idleBob * (1 - fade)
      }
    } else {
      // Reset arms Z
      if (rArm) rArm.rotation.z = THREE.MathUtils.lerp(rArm.rotation.z, 0, 0.05)
      if (lArm) lArm.rotation.z = THREE.MathUtils.lerp(lArm.rotation.z, 0, 0.05)
      if (head) {
        head.rotation.z = THREE.MathUtils.lerp(head.rotation.z, 0, 0.05)
        head.rotation.y = Math.sin(t * 0.5) * 0.08 - 0.15 // Slightly looking at grid
      }
    }

    // === SAD ===
    if (sadStart.current >= 0) {
      sadStart.current += delta
      if (head) {
        head.rotation.x = THREE.MathUtils.lerp(head.rotation.x, 0.4, 0.03) // Look down
      }
      yOffset = idleBob * 0.3 // Barely bobbing
    }

    groupRef.current.position.y = yOffset
  })

  return (
    <group ref={groupRef} position={[3.8, 0, 0.8]}>
      {/* === HEAD === */}
      <group ref={headRef} position={[0, 2.65, 0]}>
        <mesh castShadow>
          <boxGeometry args={[0.88, 0.88, 0.88]} />
          <meshStandardMaterial color={SKIN} roughness={0.8} />
        </mesh>
        {/* Left eye */}
        <mesh position={[-0.18, 0.06, 0.445]}>
          <boxGeometry args={[0.14, 0.16, 0.01]} />
          <meshStandardMaterial color={EYES} />
        </mesh>
        {/* Right eye */}
        <mesh position={[0.18, 0.06, 0.445]}>
          <boxGeometry args={[0.14, 0.16, 0.01]} />
          <meshStandardMaterial color={EYES} />
        </mesh>
        {/* Smile */}
        <mesh position={[0, -0.18, 0.445]}>
          <boxGeometry args={[0.32, 0.07, 0.01]} />
          <meshStandardMaterial color={MOUTH} />
        </mesh>
        {/* Smile corners (slight curve illusion) */}
        <mesh position={[-0.18, -0.14, 0.445]}>
          <boxGeometry args={[0.06, 0.06, 0.01]} />
          <meshStandardMaterial color={MOUTH} />
        </mesh>
        <mesh position={[0.18, -0.14, 0.445]}>
          <boxGeometry args={[0.06, 0.06, 0.01]} />
          <meshStandardMaterial color={MOUTH} />
        </mesh>
      </group>

      {/* === TORSO === */}
      <mesh position={[0, 1.85, 0]} castShadow>
        <boxGeometry args={[0.88, 0.72, 0.44]} />
        <meshStandardMaterial color={SHIRT} roughness={0.7} />
      </mesh>
      {/* Shirt logo (small white square) */}
      <mesh position={[0.15, 1.92, 0.225]}>
        <boxGeometry args={[0.18, 0.18, 0.01]} />
        <meshStandardMaterial color="#FFFFFF" />
      </mesh>

      {/* === RIGHT ARM (with hammer) === */}
      <group ref={rightArmRef} position={[0.58, 2.15, 0]}>
        <mesh position={[0, -0.35, 0]} castShadow>
          <boxGeometry args={[0.28, 0.72, 0.28]} />
          <meshStandardMaterial color={SKIN} roughness={0.8} />
        </mesh>
        {/* Hammer handle */}
        <mesh position={[0, -0.72, 0.12]} rotation={[0.2, 0, 0]}>
          <boxGeometry args={[0.06, 0.36, 0.06]} />
          <meshStandardMaterial color={HAMMER_HANDLE} roughness={0.9} />
        </mesh>
        {/* Hammer head */}
        <mesh position={[0, -0.92, 0.16]} rotation={[0.2, 0, 0]}>
          <boxGeometry args={[0.18, 0.1, 0.14]} />
          <meshStandardMaterial color={HAMMER_HEAD} roughness={0.4} metalness={0.3} />
        </mesh>
      </group>

      {/* === LEFT ARM === */}
      <group ref={leftArmRef} position={[-0.58, 2.15, 0]}>
        <mesh position={[0, -0.35, 0]} castShadow>
          <boxGeometry args={[0.28, 0.72, 0.28]} />
          <meshStandardMaterial color={SKIN} roughness={0.8} />
        </mesh>
      </group>

      {/* === RIGHT LEG === */}
      <mesh position={[0.19, 0.95, 0]} castShadow>
        <boxGeometry args={[0.38, 0.82, 0.4]} />
        <meshStandardMaterial color={PANTS} roughness={0.85} />
      </mesh>
      {/* Shoe */}
      <mesh position={[0.19, 0.46, 0.06]}>
        <boxGeometry args={[0.38, 0.16, 0.48]} />
        <meshStandardMaterial color="#2C2C2C" roughness={0.9} />
      </mesh>

      {/* === LEFT LEG === */}
      <mesh position={[-0.19, 0.95, 0]} castShadow>
        <boxGeometry args={[0.38, 0.82, 0.4]} />
        <meshStandardMaterial color={PANTS} roughness={0.85} />
      </mesh>
      {/* Shoe */}
      <mesh position={[-0.19, 0.46, 0.06]}>
        <boxGeometry args={[0.38, 0.16, 0.48]} />
        <meshStandardMaterial color="#2C2C2C" roughness={0.9} />
      </mesh>
    </group>
  )
}
