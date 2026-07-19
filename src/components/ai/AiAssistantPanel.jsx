import { useEffect, useRef, useState } from 'react'
import { FaPaperPlane } from 'react-icons/fa6'
import { Button, Input } from '@/components/ui'
import { useAiAssistant } from '@/hooks/useAiAssistant'

function AiAssistantPanel() {
  const { messages, sending, error, send, suggestions } = useAiAssistant()
  const [draft, setDraft] = useState('')
  const bottomRef = useRef(null)

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' })
  }, [messages.length, sending])

  const handleSubmit = async (event) => {
    event.preventDefault()
    if (!draft.trim() || sending) return
    const question = draft
    setDraft('')
    await send(question)
  }

  return (
    <div className="flex min-h-0 flex-1 flex-col">
      <div className="flex min-h-0 flex-1 flex-col gap-2.5 overflow-y-auto px-4 py-3">
        {messages.length === 0 && (
          <div className="space-y-3">
            <p className="text-body-sm text-foreground-subtle">
              Ask anything about Ali&apos;s skills, projects, or experience. Answers are grounded in
              this portfolio.
            </p>
            <div className="flex flex-col gap-2">
              {suggestions.map((suggestion) => (
                <button
                  key={suggestion}
                  type="button"
                  onClick={() => send(suggestion)}
                  disabled={sending}
                  className="text-caption rounded-xl border border-border-subtle bg-surface-elevated px-3 py-2 text-left text-foreground transition-colors hover:border-primary/40 hover:text-primary disabled:opacity-60"
                >
                  {suggestion}
                </button>
              ))}
            </div>
          </div>
        )}

        {messages.map((message) => {
          const mine = message.role === 'user'
          return (
            <div key={message.id} className={`flex flex-col ${mine ? 'items-end' : 'items-start'}`}>
              <div
                className={`max-w-[90%] rounded-2xl px-3.5 py-2 text-body-sm whitespace-pre-wrap ${
                  mine
                    ? 'rounded-br-md bg-primary text-primary-foreground'
                    : 'rounded-bl-md bg-surface-elevated text-foreground'
                }`}
              >
                {message.content}
              </div>
              <span className="text-caption mt-1 text-foreground-subtle">
                {mine ? 'You' : 'AI assistant'}
              </span>
            </div>
          )
        })}

        {sending && (
          <p className="text-caption text-foreground-subtle">Thinking…</p>
        )}
        <div ref={bottomRef} />
      </div>

      {error && (
        <p className="text-caption px-4 pb-1 text-error" role="alert">
          {error}
        </p>
      )}

      <form onSubmit={handleSubmit} className="flex items-end gap-2 border-t border-border-subtle p-3">
        <Input
          id="ai-draft"
          aria-label="Ask the AI assistant"
          value={draft}
          onChange={(e) => setDraft(e.target.value)}
          placeholder="Ask about skills, projects…"
          className="flex-1"
          autoComplete="off"
          maxLength={400}
        />
        <Button
          type="submit"
          variant="primary"
          size="md"
          loading={sending}
          disabled={!draft.trim()}
          aria-label="Send question"
        >
          <FaPaperPlane className="size-3.5" />
        </Button>
      </form>
    </div>
  )
}

export default AiAssistantPanel
