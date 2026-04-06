import { Suspense, useEffect } from 'react'
import { Canvas } from '@react-three/fiber'
import { useWordle } from './hooks/useWordle'
import GameScene from './components/GameScene'
import Keyboard from './components/Keyboard'
import GameOverModal from './components/GameOverModal'

export default function App() {
  const game = useWordle()

  // Physical keyboard input
  useEffect(() => {
    const onKeyDown = (e) => {
      if (e.ctrlKey || e.metaKey || e.altKey) return
      if (e.repeat) return
      if (e.key === 'Enter') game.handleKey('ENTER')
      else if (e.key === 'Backspace') game.handleKey('BACKSPACE')
      else if (/^[a-zA-Z]$/.test(e.key)) game.handleKey(e.key.toUpperCase())
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [game.handleKey])

  return (
    <div className="w-screen h-screen overflow-hidden select-none">
      {/* 3D Canvas — fills entire screen */}
      <Canvas
        camera={{ position: [1.5, 4, 9], fov: 42 }}
        shadows
        dpr={[1, 2]}
        className="!fixed inset-0"
      >
        <Suspense fallback={null}>
          <GameScene
            guesses={game.guesses}
            currentGuess={game.currentGuess}
            isRevealing={game.isRevealing}
            shake={game.shake}
            getLetterStatus={game.getLetterStatus}
            gameStatus={game.gameStatus}
          />
        </Suspense>
      </Canvas>

      {/* Title */}
      <div className="fixed top-3 left-0 right-0 text-center pointer-events-none z-10">
        <h1 className="font-bungee text-3xl sm:text-4xl md:text-5xl text-white title-glow tracking-wider">
          BLOCKDLE
        </h1>
      </div>

      {/* Toast message */}
      {game.message && (
        <div className="fixed top-16 left-1/2 -translate-x-1/2 z-20 pointer-events-none">
          <div className="bg-gray-900/90 text-white font-rubik font-bold text-sm px-5 py-2.5 rounded-lg shadow-xl">
            {game.message}
          </div>
        </div>
      )}

      {/* Keyboard */}
      <div className="fixed bottom-0 left-0 right-0 z-10 px-1.5 pb-3 pt-1">
        <Keyboard onKey={game.handleKey} keyboardStatus={game.keyboardStatus} />
      </div>

      {/* Game Over Modal */}
      {game.gameStatus !== 'playing' && !game.isRevealing && (
        <GameOverModal
          gameStatus={game.gameStatus}
          solution={game.solution}
          guesses={game.guesses}
          onPlayAgain={game.resetGame}
        />
      )}
    </div>
  )
}
