import { useTypewriter } from '@/hooks'

function TypingRole({ words, className }) {
  const { text } = useTypewriter(words, {
    typingSpeed: 65,
    deletingSpeed: 35,
    pauseDuration: 1600,
  })

  return (
    <span className={className}>
      <span aria-live="off">{text}</span>
      <span
        className="animate-cursor-blink ml-0.5 inline-block h-[1.05em] w-[2px] translate-y-[0.1em] bg-primary align-middle"
        aria-hidden="true"
      />
      <span className="sr-only">{words.join(', ')}</span>
    </span>
  )
}

export default TypingRole
