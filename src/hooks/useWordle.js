import { useState, useCallback, useRef } from 'react'
import { WORDS, VALID_GUESSES } from '../data/words'

const getRandomWord = () => WORDS[Math.floor(Math.random() * WORDS.length)]

export function useWordle() {
  const [solution] = useState(() => getRandomWord())
  const [guesses, setGuesses] = useState([])
  const [currentGuess, setCurrentGuess] = useState('')
  const [gameStatus, setGameStatus] = useState('playing') // 'playing' | 'won' | 'lost'
  const [isRevealing, setIsRevealing] = useState(false)
  const [shake, setShake] = useState(false)
  const [message, setMessage] = useState('')
  const solutionRef = useRef(solution)

  const getLetterStatus = useCallback((guess) => {
    const result = Array(5).fill('absent')
    const solutionChars = solutionRef.current.split('')
    const guessChars = guess.toUpperCase().split('')

    // First pass: mark correct
    guessChars.forEach((char, i) => {
      if (char === solutionChars[i]) {
        result[i] = 'correct'
        solutionChars[i] = null
      }
    })

    // Second pass: mark present
    guessChars.forEach((char, i) => {
      if (result[i] === 'correct') return
      const idx = solutionChars.indexOf(char)
      if (idx !== -1) {
        result[i] = 'present'
        solutionChars[idx] = null
      }
    })

    return result
  }, [])

  const keyboardStatus = useCallback(() => {
    const status = {}
    guesses.forEach((guess) => {
      const statuses = getLetterStatus(guess)
      guess.split('').forEach((letter, i) => {
        const current = status[letter]
        const next = statuses[i]
        if (current === 'correct') return
        if (current === 'present' && next !== 'correct') return
        status[letter] = next
      })
    })
    return status
  }, [guesses, getLetterStatus])

  const showMessage = useCallback((msg, duration = 1500) => {
    setMessage(msg)
    setTimeout(() => setMessage(''), duration)
  }, [])

  const handleKey = useCallback(
    (key) => {
      if (gameStatus !== 'playing' || isRevealing) return

      if (key === 'ENTER') {
        if (currentGuess.length !== 5) {
          setShake(true)
          showMessage('Not enough letters')
          setTimeout(() => setShake(false), 600)
          return
        }
        if (!VALID_GUESSES.has(currentGuess.toLowerCase())) {
          setShake(true)
          showMessage('Not in word list')
          setTimeout(() => setShake(false), 600)
          return
        }

        setIsRevealing(true)
        const newGuesses = [...guesses, currentGuess]
        setGuesses(newGuesses)

        const won = currentGuess.toUpperCase() === solutionRef.current.toUpperCase()
        const lost = !won && newGuesses.length >= 6

        setTimeout(() => {
          setIsRevealing(false)
          setCurrentGuess('')
          if (won) {
            setGameStatus('won')
            showMessage('Genius!', 3000)
          } else if (lost) {
            setGameStatus('lost')
          }
        }, 1800)

        return
      }

      if (key === 'BACKSPACE') {
        setCurrentGuess((prev) => prev.slice(0, -1))
        return
      }

      if (currentGuess.length < 5 && /^[A-Z]$/.test(key)) {
        setCurrentGuess((prev) => prev + key)
      }
    },
    [currentGuess, guesses, gameStatus, isRevealing, showMessage]
  )

  const resetGame = useCallback(() => {
    solutionRef.current = getRandomWord()
    setGuesses([])
    setCurrentGuess('')
    setGameStatus('playing')
    setIsRevealing(false)
    setMessage('')
  }, [])

  return {
    solution: solutionRef.current,
    guesses,
    currentGuess,
    gameStatus,
    isRevealing,
    shake,
    message,
    handleKey,
    resetGame,
    getLetterStatus,
    keyboardStatus: keyboardStatus(),
  }
}
