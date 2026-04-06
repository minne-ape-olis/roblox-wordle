import { useRef, useState, useEffect } from 'react'
import { useFrame } from '@react-three/fiber'
import { Text } from '@react-three/drei'
import * as THREE from 'three'

const COLORS = {
  empty: '#C8C8CC',
  filled: '#A1A1AA',
  correct: '#00B06F',
  present: '#FFB800',
  absent: '#52525B',
}

export default function LetterCube({
  letter,
  status,
  position,
  revealDelay = 0,
  isRevealing,
  shake,
  isActiveRow,
  cubeSize = 0.82,
}) {
  const groupRef = useRef()
  const innerRef = useRef()
  const [displayColor, setDisplayColor] = useState(
    status && !isRevealing ? COLORS[status] : COLORS.empty
  )
  const [animPhase, setAnimPhase] = useState('idle')
  const animTime = useRef(0)
  const prevLetter = useRef('')
  const popTime = useRef(-1)
  const shakeTime = useRef(0)

  // When a letter is typed — pop-in animation
  useEffect(() => {
    if (letter && letter !== prevLetter.current) {
      popTime.current = 0
      setDisplayColor(COLORS.filled)
    } else if (!letter && prevLetter.current) {
      popTime.current = -1
      setDisplayColor(COLORS.empty)
    }
    prevLetter.current = letter
  }, [letter])

  // Already-revealed cubes (from previous guesses)
  useEffect(() => {
    if (status && !isRevealing) {
      setDisplayColor(COLORS[status])
    }
  }, [status, isRevealing])

  // Start reveal animation
  useEffect(() => {
    if (isRevealing && status) {
      const timer = setTimeout(() => {
        setAnimPhase('squish')
        animTime.current = 0
      }, revealDelay)
      return () => clearTimeout(timer)
    }
  }, [isRevealing, status, revealDelay])

  useFrame((state, delta) => {
    if (!innerRef.current || !groupRef.current) return

    // === Pop-in animation ===
    if (popTime.current >= 0 && popTime.current < 1) {
      popTime.current += delta * 7
      const t = Math.min(popTime.current, 1)
      // Overshoot bounce
      const bounce = t < 0.6
        ? THREE.MathUtils.lerp(0.4, 1.15, t / 0.6)
        : THREE.MathUtils.lerp(1.15, 1.0, (t - 0.6) / 0.4)
      innerRef.current.scale.set(bounce, bounce, bounce)
      if (t >= 1) popTime.current = -1
    }

    // === Reveal animation ===
    if (animPhase === 'squish') {
      animTime.current += delta * 4.5
      const t = Math.min(animTime.current, 1)
      innerRef.current.scale.y = Math.max(0.02, 1 - t)
      if (t >= 1) {
        setDisplayColor(COLORS[status])
        setAnimPhase('expand')
        animTime.current = 0
      }
    } else if (animPhase === 'expand') {
      animTime.current += delta * 4
      const t = Math.min(animTime.current, 1)
      // Bounce overshoot
      const s = t < 0.7
        ? THREE.MathUtils.lerp(0.02, 1.12, t / 0.7)
        : THREE.MathUtils.lerp(1.12, 1.0, (t - 0.7) / 0.3)
      innerRef.current.scale.y = s
      if (t >= 1) {
        innerRef.current.scale.y = 1
        setAnimPhase('idle')
      }
    }

    // === Shake animation ===
    if (shake) {
      shakeTime.current += delta
      const offset = Math.sin(shakeTime.current * 45) * 0.08 * Math.max(0, 1 - shakeTime.current * 2)
      groupRef.current.position.x = position[0] + offset
    } else {
      shakeTime.current = 0
      groupRef.current.position.x = THREE.MathUtils.lerp(
        groupRef.current.position.x,
        position[0],
        0.3
      )
    }
  })

  const half = cubeSize / 2

  return (
    <group ref={groupRef} position={position}>
      <group ref={innerRef}>
        {/* Main cube */}
        <mesh castShadow receiveShadow>
          <boxGeometry args={[cubeSize, cubeSize, cubeSize]} />
          <meshStandardMaterial
            color={displayColor}
            roughness={0.65}
            metalness={0.05}
          />
        </mesh>

        {/* Subtle edge highlight (top face bevel illusion) */}
        <mesh position={[0, half + 0.001, 0]} rotation={[-Math.PI / 2, 0, 0]}>
          <planeGeometry args={[cubeSize - 0.04, cubeSize - 0.04]} />
          <meshStandardMaterial
            color={displayColor}
            roughness={0.5}
            metalness={0.1}
            toneMapped={false}
          />
        </mesh>

        {/* Letter on front face */}
        {letter && (
          <Text
            position={[0, 0, half + 0.01]}
            fontSize={0.48}
            color="#FFFFFF"
            anchorX="center"
            anchorY="middle"
            outlineWidth={0.025}
            outlineColor="rgba(0,0,0,0.35)"
          >
            {letter}
          </Text>
        )}
      </group>
    </group>
  )
}
