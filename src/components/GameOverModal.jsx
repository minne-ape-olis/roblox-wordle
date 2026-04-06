const MESSAGES = {
  won: ['Genius!', 'Magnificent!', 'Impressive!', 'Splendid!', 'Great!', 'Phew!'],
  lost: 'Better luck next time!',
}

export default function GameOverModal({ gameStatus, solution, guesses, onPlayAgain }) {
  const won = gameStatus === 'won'
  const message = won
    ? MESSAGES.won[Math.min(guesses.length - 1, MESSAGES.won.length - 1)]
    : MESSAGES.lost

  return (
    <div className="fixed inset-0 z-30 flex items-center justify-center modal-backdrop bg-black/40">
      <div
        className="
          bg-white rounded-2xl shadow-2xl p-6 sm:p-8 mx-4
          max-w-sm w-full text-center
          border-4 border-zinc-200
          animate-[bounceIn_0.4s_ease-out]
        "
      >
        {/* Character emoji */}
        <div className="text-5xl mb-3">
          {won ? '🏆' : '😔'}
        </div>

        <h2 className="font-rubik font-black text-2xl sm:text-3xl text-zinc-800 mb-2">
          {won ? 'You Won!' : 'Game Over'}
        </h2>

        <p className="font-rubik text-zinc-500 text-base mb-1">
          {message}
        </p>

        {!won && (
          <p className="font-rubik text-zinc-700 mb-4">
            The word was{' '}
            <span className="font-black text-roblox-blue tracking-wider">
              {solution}
            </span>
          </p>
        )}

        {won && (
          <p className="font-rubik text-zinc-500 text-sm mb-4">
            Solved in {guesses.length} {guesses.length === 1 ? 'guess' : 'guesses'}
          </p>
        )}

        <button
          onClick={onPlayAgain}
          className="
            roblox-key font-rubik font-bold text-white text-lg
            bg-roblox-blue hover:bg-blue-600
            px-8 py-3 rounded-xl
            transition-colors
          "
        >
          Play Again
        </button>
      </div>
    </div>
  )
}
