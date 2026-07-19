import { useEffect, useRef, useState } from 'react'
import { FaComments, FaCircleExclamation, FaPaperPlane } from 'react-icons/fa6'
import { Button, Input } from '@/components/ui'
import { useAdminChat } from '@/hooks/useAdminChat'
import { cn } from '@/utils'

function formatTime(iso) {
  try {
    return new Date(iso).toLocaleString(undefined, {
      month: 'short',
      day: 'numeric',
      hour: 'numeric',
      minute: '2-digit',
    })
  } catch {
    return ''
  }
}

function Chat() {
  const {
    conversations,
    activeId,
    setActiveId,
    activeConversation,
    messages,
    error,
    loading,
    sending,
    send,
  } = useAdminChat()
  const [draft, setDraft] = useState('')
  const bottomRef = useRef(null)

  useEffect(() => {
    document.title = 'Live Chat'
  }, [])

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' })
  }, [messages.length, activeId])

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

  return (
    <div className="container-app section-padding-sm">
      <div className="mb-6">
        <p className="text-overline mb-2">Inbox</p>
        <h1 className="text-heading-lg">Live Chat</h1>
        <p className="text-body-sm mt-2 text-foreground-subtle">
          Real-time conversations with portfolio visitors.
        </p>
      </div>

      {error && (
        <div className="mb-4 flex items-center gap-3 rounded-xl border border-error/30 bg-error-muted px-4 py-3 text-error">
          <FaCircleExclamation className="size-4 shrink-0" aria-hidden="true" />
          <p className="text-body-sm font-medium">{error}</p>
        </div>
      )}

      <div className="grid h-[min(36rem,70vh)] overflow-hidden rounded-2xl border border-border-subtle bg-surface lg:grid-cols-[18rem_1fr]">
        <aside className="flex min-h-0 flex-col border-b border-border-subtle lg:border-b-0 lg:border-r">
          <div className="border-b border-border-subtle px-4 py-3">
            <p className="text-body-sm font-semibold text-foreground">Conversations</p>
            <p className="text-caption text-foreground-subtle">
              {loading ? 'Loading…' : `${conversations.length} total`}
            </p>
          </div>
          <div className="min-h-0 flex-1 overflow-y-auto">
            {!loading && conversations.length === 0 && (
              <p className="text-caption p-4 text-foreground-subtle">
                No chats yet. When a visitor opens the chat bubble on your site, they&apos;ll show up
                here.
              </p>
            )}
            {conversations.map((conversation) => (
              <button
                key={conversation.id}
                type="button"
                onClick={() => setActiveId(conversation.id)}
                className={cn(
                  'flex w-full flex-col gap-0.5 border-b border-border-subtle px-4 py-3 text-left transition-colors',
                  activeId === conversation.id
                    ? 'bg-primary-subtle'
                    : 'hover:bg-surface-elevated',
                )}
              >
                <span className="text-body-sm font-medium text-foreground">
                  {conversation.visitorName}
                </span>
                <span className="text-caption text-foreground-subtle">
                  {conversation.visitorEmail || 'No email'} · {formatTime(conversation.updatedAt)}
                </span>
              </button>
            ))}
          </div>
        </aside>

        <section className="flex min-h-0 flex-col">
          {!activeConversation ? (
            <div className="flex flex-1 flex-col items-center justify-center gap-3 px-6 text-center">
              <div className="flex size-12 items-center justify-center rounded-xl bg-primary-subtle text-primary">
                <FaComments className="size-5" aria-hidden="true" />
              </div>
              <p className="text-body-sm text-foreground-subtle">
                Select a conversation to reply.
              </p>
            </div>
          ) : (
            <>
              <div className="border-b border-border-subtle px-4 py-3">
                <p className="text-body-sm font-semibold text-foreground">
                  {activeConversation.visitorName}
                </p>
                <p className="text-caption text-foreground-subtle">
                  {activeConversation.visitorEmail || 'No email provided'}
                </p>
              </div>

              <div className="flex min-h-0 flex-1 flex-col gap-2.5 overflow-y-auto px-4 py-3">
                {messages.map((message) => {
                  const mine = message.senderRole === 'admin'
                  return (
                    <div
                      key={message.id}
                      className={`flex flex-col ${mine ? 'items-end' : 'items-start'}`}
                    >
                      <div
                        className={`max-w-[80%] rounded-2xl px-3.5 py-2 text-body-sm ${
                          mine
                            ? 'rounded-br-md bg-primary text-primary-foreground'
                            : 'rounded-bl-md bg-surface-elevated text-foreground'
                        }`}
                      >
                        {message.content}
                      </div>
                      <span className="text-caption mt-1 text-foreground-subtle">
                        {mine ? 'You' : activeConversation.visitorName} ·{' '}
                        {formatTime(message.createdAt)}
                      </span>
                    </div>
                  )
                })}
                <div ref={bottomRef} />
              </div>

              <form
                onSubmit={handleSend}
                className="flex items-end gap-2 border-t border-border-subtle p-3"
              >
                <Input
                  id="admin-chat-draft"
                  aria-label="Reply"
                  value={draft}
                  onChange={(e) => setDraft(e.target.value)}
                  placeholder="Write a reply…"
                  className="flex-1"
                  autoComplete="off"
                />
                <Button
                  type="submit"
                  variant="primary"
                  size="md"
                  loading={sending}
                  disabled={!draft.trim()}
                  aria-label="Send reply"
                >
                  <FaPaperPlane className="size-3.5" />
                </Button>
              </form>
            </>
          )}
        </section>
      </div>
    </div>
  )
}

export default Chat
