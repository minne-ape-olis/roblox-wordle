import { OrbitControls } from '@react-three/drei'
import LetterGrid from './LetterGrid'
import RobloxCharacter from './RobloxCharacter'
import Ground from './Ground'

export default function GameScene({
  guesses,
  currentGuess,
  isRevealing,
  shake,
  getLetterStatus,
  gameStatus,
}) {
  return (
    <>
      {/* Sky background */}
      <color attach="background" args={['#6EC6FF']} />
      <fog attach="fog" args={['#6EC6FF', 18, 35]} />

      {/* Lighting */}
      <ambientLight intensity={0.65} />
      <directionalLight
        position={[6, 10, 8]}
        intensity={1.2}
        castShadow
        shadow-mapSize={[1024, 1024]}
        shadow-camera-far={30}
        shadow-camera-left={-8}
        shadow-camera-right={8}
        shadow-camera-top={8}
        shadow-camera-bottom={-8}
      />
      <directionalLight position={[-4, 6, -4]} intensity={0.3} color="#B8D4FF" />
      <hemisphereLight args={['#B8E0FF', '#4B974B', 0.3]} />

      {/* Orbit — tight limits so it feels like a gentle look-around */}
      <OrbitControls
        enableZoom={false}
        enablePan={false}
        maxPolarAngle={Math.PI / 2.1}
        minPolarAngle={Math.PI / 5}
        maxAzimuthAngle={Math.PI / 5}
        minAzimuthAngle={-Math.PI / 5}
        target={[0.5, 2.8, 0]}
        dampingFactor={0.08}
        enableDamping
      />

      {/* Scene */}
      <Ground />
      <LetterGrid
        guesses={guesses}
        currentGuess={currentGuess}
        isRevealing={isRevealing}
        shake={shake}
        getLetterStatus={getLetterStatus}
      />
      <RobloxCharacter
        currentGuess={currentGuess}
        gameStatus={gameStatus}
        isRevealing={isRevealing}
      />

      {/* Decorative blocks scattered around */}
      <DecoBlocks />
    </>
  )
}

/** Small colored blocks scattered on the ground for Roblox vibes */
function DecoBlocks() {
  const blocks = [
    { pos: [-4, 0.25, -1], color: '#FF6B6B', scale: 0.5 },
    { pos: [-3.5, 0.2, 1.5], color: '#FFD93D', scale: 0.4 },
    { pos: [5.5, 0.3, -2], color: '#6BCB77', scale: 0.6 },
    { pos: [6, 0.2, 1], color: '#4D96FF', scale: 0.4 },
    { pos: [-2, 0.15, 3], color: '#FF922B', scale: 0.3 },
    { pos: [4, 0.2, 3.5], color: '#CC5DE8', scale: 0.4 },
    { pos: [-5, 0.35, -3], color: '#20C997', scale: 0.7 },
    { pos: [7, 0.25, -0.5], color: '#F06595', scale: 0.5 },
  ]

  return (
    <group>
      {blocks.map((b, i) => (
        <mesh key={i} position={b.pos} castShadow receiveShadow>
          <boxGeometry args={[b.scale, b.scale, b.scale]} />
          <meshStandardMaterial color={b.color} />
        </mesh>
      ))}
    </group>
  )
}
