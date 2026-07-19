import { useEffect, useRef, useState } from 'react'
import { FaPaperPlane } from 'react-icons/fa6'
import { Button, Input, InputField } from '@/components/ui'
import { useVisitorChat } from '@/hooks/useVisitorChat'

function formatTime(iso) {
  try {
    return new Date(iso).toLocaleTimeString(undefined, {
      hour: 'numeric',
      minute: '2-digit',
    })
  } catch {
    return ''
  }
}

function VisitorChatPanel() {
  const { session, messages, status, error, sending, start, send } = useVisitorChat()
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [draft, setDraft] = useState('')
  const [formError, setFormError] = useState('')
  const bottomRef = useRef(null)

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' })
  }, [messages.length])

  const handleStart = async (event) => {
    event.preventDefault()
    setFormError('')
    if (!name.trim()) {
      setFormError('Please enter your name.')
      return
    }
    try {
      await start({ name, email })
    } catch {
      // error surfaced via hook
    }
  }

  const handleSend = async (event) => {
    event.preventDefault()
    if (!draft.trim() || sending) return
    const content = draft
    setDraft('')
    try {
      await send(content)
    } catch {
      setDraft(content)
    }
  }

  if (!session) {
    return (
      <form onSubmit={handleStart} className="flex flex-1 flex-col gap-3 p-4">
        <p className="text-body-sm text-foreground-subtle">
          Leave your name and say hello — I&apos;ll reply here in real time when I&apos;m around.
        </p>
        <InputField
          id="chat-name"
          label="Name"
          required
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder="Your name"
          autoComplete="name"
          error={formError}
        />
        <InputField
          id="chat-email"
          label="Email (optional)"
          type="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder="you@example.com"
          autoComplete="email"
        />
        {(formError || error) && (
          <p className="text-caption text-error" role="alert">
            {formError || error}
          </p>
        )}
        <Button type="submit" variant="primary" size="md" className="mt-auto w-full" loading={status === 'starting'}>
          Start chat
        </Button>
      </form>
    )
  }

  return (
    <div className="flex min-h-0 flex-1 flex-col">
      <div className="border-b border-border-subtle px-4 py-2.5">
        <p className="text-caption text-foreground-subtle">
          Chatting as <span className="font-medium text-foreground">{session.visitorName}</span>
        </p>
      </div>

      <div className="flex min-h-0 flex-1 flex-col gap-2.5 overflow-y-auto px-4 py-3">
        {messages.length === 0 && (
          <p className="text-caption text-center text-foreground-subtle">
            No messages yet — say hi!
          </p>
        )}
        {messages.map((message) => {
          const mine = message.senderRole === 'visitor'
          return (
            <div
              key={message.id}
              className={`flex flex-col ${mine ? 'items-end' : 'items-start'}`}
            >
              <div
                className={`max-w-[85%] rounded-2xl px-3.5 py-2 text-body-sm ${
                  mine
                    ? 'rounded-br-md bg-primary text-primary-foreground'
                    : 'rounded-bl-md bg-surface-elevated text-foreground'
                }`}
              >
                {message.content}
              </div>
              <span className="text-caption mt-1 text-foreground-subtle">
                {mine ? 'You' : 'Ali'} · {formatTime(message.createdAt)}
              </span>
            </div>
          )
        })}
        <div ref={bottomRef} />
      </div>

      {error && (
        <p className="text-caption px-4 text-error" role="alert">
          {error}
        </p>
      )}

      <form onSubmit={handleSend} className="flex items-end gap-2 border-t border-border-subtle p-3">
        <Input
          id="chat-draft"
          aria-label="Message"
          value={draft}
          onChange={(e) => setDraft(e.target.value)}
          placeholder="Type a message…"
          className="flex-1"
          autoComplete="off"
        />
        <Button
          type="submit"
          variant="primary"
          size="md"
          loading={sending}
          disabled={!draft.trim()}
          aria-label="Send message"
        >
          <FaPaperPlane className="size-3.5" />
        </Button>
      </form>
    </div>
  )
}

export default VisitorChatPanel
