const ROWS = [
  ['Q', 'W', 'E', 'R', 'T', 'Y', 'U', 'I', 'O', 'P'],
  ['A', 'S', 'D', 'F', 'G', 'H', 'J', 'K', 'L'],
  ['ENTER', 'Z', 'X', 'C', 'V', 'B', 'N', 'M', 'BACK'],
]

const STATUS_COLORS = {
  correct: 'bg-roblox-green text-white',
  present: 'bg-roblox-yellow text-white',
  absent: 'bg-zinc-600 text-white',
}

export default function Keyboard({ onKey, keyboardStatus }) {
  const handleClick = (key) => {
    if (key === 'BACK') onKey('BACKSPACE')
    else onKey(key)
  }

  return (
    <div className="flex flex-col items-center gap-1.5 max-w-lg mx-auto">
      {ROWS.map((row, ri) => (
        <div key={ri} className="flex gap-1 sm:gap-1.5 justify-center w-full">
          {row.map((key) => {
            const isWide = key === 'ENTER' || key === 'BACK'
            const status = keyboardStatus[key]
            const colorClass = status
              ? STATUS_COLORS[status]
              : 'bg-zinc-300 text-zinc-800'

            return (
              <button
                key={key}
                onClick={() => handleClick(key)}
                className={`
                  roblox-key font-rubik font-bold rounded-lg
                  flex items-center justify-center
                  active:brightness-90 transition-colors
                  ${colorClass}
                  ${isWide ? 'px-2.5 sm:px-4 text-[10px] sm:text-xs min-w-[52px] sm:min-w-[65px]' : 'text-sm sm:text-base min-w-[28px] sm:min-w-[36px]'}
                  h-[46px] sm:h-[52px]
                `}
              >
                {key === 'BACK' ? '⌫' : key}
              </button>
            )
          })}
        </div>
      ))}
    </div>
  )
}
