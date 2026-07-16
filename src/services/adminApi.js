import { supabase } from '@/lib/supabaseClient'

async function authorizedFetch(url, options = {}) {
  const { data } = await supabase.auth.getSession()
  const token = data.session?.access_token

  const response = await fetch(url, {
    ...options,
    headers: {
      ...options.headers,
      Authorization: `Bearer ${token}`,
    },
  })

  const body = await response.json().catch(() => ({}))

  if (!response.ok) {
    const error = new Error(body.error || 'Request failed')
    error.status = response.status
    throw error
  }

  return body
}

export function fetchContactMessages() {
  return authorizedFetch('/api/messages')
}

export function updateContactMessageStatus(id, status) {
  return authorizedFetch('/api/messages', {
    method: 'PATCH',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ id, status }),
  })
}
