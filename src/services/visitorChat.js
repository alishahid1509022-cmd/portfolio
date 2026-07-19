import { supabase } from '@/lib/supabaseClient'

const STORAGE_KEY = 'portfolio_chat_session'

export function loadVisitorChatSession() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    if (!raw) return null
    const parsed = JSON.parse(raw)
    if (!parsed?.conversationId || !parsed?.visitorToken) return null
    return parsed
  } catch {
    return null
  }
}

export function saveVisitorChatSession(session) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(session))
  } catch {
    // private mode / quota — chat still works for this page load
  }
}

export function clearVisitorChatSession() {
  try {
    localStorage.removeItem(STORAGE_KEY)
  } catch {
    // no-op
  }
}

export async function startVisitorChat({ name, email }) {
  const { data, error } = await supabase.rpc('start_visitor_chat', {
    p_visitor_name: name.trim(),
    p_visitor_email: email?.trim() || null,
  })

  if (error) throw new Error(error.message || 'Could not start chat.')

  const row = Array.isArray(data) ? data[0] : data
  if (!row?.id || !row?.visitor_token) {
    throw new Error('Could not start chat.')
  }

  const session = {
    conversationId: row.id,
    visitorToken: row.visitor_token,
    visitorName: name.trim(),
  }
  saveVisitorChatSession(session)
  return session
}

export async function fetchVisitorMessages(conversationId, visitorToken) {
  const { data, error } = await supabase.rpc('get_visitor_messages', {
    p_conversation_id: conversationId,
    p_visitor_token: visitorToken,
  })

  if (error) throw new Error(error.message || 'Could not load messages.')
  return (data || []).map(normalizeMessage)
}

export async function sendVisitorMessage(conversationId, visitorToken, content) {
  const { data, error } = await supabase.rpc('send_visitor_message', {
    p_conversation_id: conversationId,
    p_visitor_token: visitorToken,
    p_content: content.trim(),
  })

  if (error) throw new Error(error.message || 'Could not send message.')
  const row = Array.isArray(data) ? data[0] : data
  return normalizeMessage(row)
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
