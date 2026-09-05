import { useEffect, useState } from 'react'
import { useReducedMotion } from './useReducedMotion.js'

export function useTypewriter(words) {
  const reducedMotion = useReducedMotion()
  const [text, setText] = useState('')

  useEffect(() => {
    if (reducedMotion) {
      setText(words[0])
      return
    }

    let wordIndex = 0
    let charIndex = 0
    let deleting = false
    let timer

    const tick = () => {
      const word = words[wordIndex]
      charIndex += deleting ? -1 : 1
      setText(word.slice(0, charIndex))

      let delay = deleting ? 40 : 80
      if (!deleting && charIndex === word.length) {
        deleting = true
        delay = 1500
      } else if (deleting && charIndex === 0) {
        deleting = false
        wordIndex = (wordIndex + 1) % words.length
        delay = 400
      }

      timer = setTimeout(tick, delay)
    }

    tick()
    return () => clearTimeout(timer)
  }, [words, reducedMotion])

  return text
}
