import { useEffect, useRef, useState } from 'react'

/**
 * Cycles through `words`, typing and deleting each one.
 * Returns the current displayed text plus an `isDeleting` flag for cursor styling.
 */
export function useTypewriter(
  words,
  {
    typingSpeed = 70,
    deletingSpeed = 40,
    pauseDuration = 1800,
    startDelay = 300,
  } = {},
) {
  const [text, setText] = useState('')
  const [wordIndex, setWordIndex] = useState(0)
  const [isDeleting, setIsDeleting] = useState(false)
  const startedRef = useRef(false)

  useEffect(() => {
    if (words.length === 0) return

    const currentWord = words[wordIndex % words.length]
    let timeoutId

    if (!startedRef.current) {
      timeoutId = setTimeout(() => {
        startedRef.current = true
        setText(currentWord.slice(0, 1))
      }, startDelay)
    } else if (!isDeleting && text === currentWord) {
      timeoutId = setTimeout(() => setIsDeleting(true), pauseDuration)
    } else if (isDeleting && text === '') {
      timeoutId = setTimeout(() => {
        setIsDeleting(false)
        setWordIndex((prev) => (prev + 1) % words.length)
      }, typingSpeed)
    } else {
      timeoutId = setTimeout(() => {
        setText((prev) =>
          isDeleting ? currentWord.slice(0, prev.length - 1) : currentWord.slice(0, prev.length + 1),
        )
      }, isDeleting ? deletingSpeed : typingSpeed)
    }

    return () => clearTimeout(timeoutId)
  }, [text, isDeleting, wordIndex, words, typingSpeed, deletingSpeed, pauseDuration, startDelay])

  return { text, isDeleting }
}
