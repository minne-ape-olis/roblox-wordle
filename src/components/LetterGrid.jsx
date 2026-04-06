import LetterCube from './LetterCube'

const ROWS = 6
const COLS = 5
const CELL = 0.95 // cube size + gap
const CUBE_SIZE = 0.82

export default function LetterGrid({
  guesses,
  currentGuess,
  isRevealing,
  shake,
  getLetterStatus,
}) {
  const cubes = []

  // Center the grid horizontally
  const offsetX = -((COLS - 1) * CELL) / 2
  const offsetY = 0.6 // lift grid above ground

  for (let row = 0; row < ROWS; row++) {
    for (let col = 0; col < COLS; col++) {
      let letter = ''
      let status = null
      let revealingThisCube = false
      let isActiveRow = false

      if (row < guesses.length) {
        // Submitted row
        letter = guesses[row][col] || ''
        const statuses = getLetterStatus(guesses[row])
        status = statuses[col]
        revealingThisCube = isRevealing && row === guesses.length - 1
      } else if (row === guesses.length && !isRevealing) {
        // Active row
        letter = currentGuess[col] || ''
        isActiveRow = true
      }

      const x = col * CELL + offsetX
      const y = (ROWS - 1 - row) * CELL + offsetY

      cubes.push(
        <LetterCube
          key={`${row}-${col}`}
          letter={letter}
          status={status}
          position={[x, y, 0]}
          isRevealing={revealingThisCube}
          revealDelay={col * 280}
          shake={shake && isActiveRow}
          isActiveRow={isActiveRow}
          cubeSize={CUBE_SIZE}
        />
      )
    }
  }

  return <group position={[0, 0, 0]}>{cubes}</group>
}
