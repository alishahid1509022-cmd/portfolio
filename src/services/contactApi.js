/**
 * Persists a contact form submission to the database via the `/api/contact`
 * serverless function (Prisma -> Supabase Postgres).
 *
 * Note: this endpoint only exists when the app is served/built by Vercel
 * (`vercel dev` or a real deployment). Plain `vite dev` does not run
 * serverless functions, so this call will fail with a 404 in that mode.
 */
export async function submitContactMessage(values) {
  const response = await fetch('/api/contact', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(values),
  })

  const data = await response.json().catch(() => ({}))

  if (!response.ok) {
    throw new Error(data.error || 'Failed to save your message. Please try again.')
  }

  return data
}
