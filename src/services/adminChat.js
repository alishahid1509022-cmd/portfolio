import { supabase } from '@/lib/supabaseClient'

/**
 * Admin-side chat helpers. Uses authenticated Supabase session + RLS
 * (is_admin). Realtime subscriptions keep the inbox live.
 */
export async function fetchConversations() {
  const { data, error } = await supabase
    .from('chat_conversations')
    .select('id, visitor_name, visitor_email, status, created_at, updated_at')
    .order('updated_at', { ascending: false })

  if (error) throw new Error(error.message || 'Failed to load conversations.')
  return (data || []).map((row) => ({
    id: row.id,
    visitorName: row.visitor_name,
    visitorEmail: row.visitor_email,
    status: row.status,
    createdAt: row.created_at,
    updatedAt: row.updated_at,
  }))
}

export async function fetchAdminMessages(conversationId) {
  const { data, error } = await supabase
    .from('chat_messages')
    .select('id, conversation_id, sender_role, content, created_at')
    .eq('conversation_id', conversationId)
    .order('created_at', { ascending: true })

  if (error) throw new Error(error.message || 'Failed to load messages.')
  return (data || []).map(normalizeMessage)
}

export async function sendAdminMessage(conversationId, content) {
  const trimmed = content.trim()
  const { data, error } = await supabase
    .from('chat_messages')
    .insert({
      conversation_id: conversationId,
      sender_role: 'admin',
      content: trimmed,
    })
    .select('id, conversation_id, sender_role, content, created_at')
    .single()

  if (error) throw new Error(error.message || 'Failed to send message.')

  await supabase
    .from('chat_conversations')
    .update({ updated_at: new Date().toISOString() })
    .eq('id', conversationId)

  return normalizeMessage(data)
}

export function subscribeToConversations(onChange) {
  const channel = supabase
    .channel('admin-chat-conversations')
    .on(
      'postgres_changes',
      { event: '*', schema: 'public', table: 'chat_conversations' },
      () => onChange(),
    )
    .subscribe()

  return () => {
    supabase.removeChannel(channel)
  }
}

export function subscribeToMessages(conversationId, onInsert) {
  const channel = supabase
    .channel(`admin-chat-messages-${conversationId}`)
    .on(
      'postgres_changes',
      {
        event: 'INSERT',
        schema: 'public',
        table: 'chat_messages',
        filter: `conversation_id=eq.${conversationId}`,
      },
      (payload) => {
        if (payload.new) onInsert(normalizeMessage(payload.new))
      },
    )
    .subscribe()

  return () => {
    supabase.removeChannel(channel)
  }
}

function normalizeMessage(row) {
  return {
    id: row.id,
    conversationId: row.conversation_id,
    senderRole: row.sender_role,
    content: row.content,
    createdAt: row.created_at,
  }
}
