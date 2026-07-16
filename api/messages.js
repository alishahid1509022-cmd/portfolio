import { prisma } from './_prisma.js'
import { requireAdmin } from './_supabaseAdmin.js'

/**
 * GET  /api/messages — returns all contact form submissions, newest first.
 * PATCH /api/messages — body: { id, status }. Updates a message's status
 *   ('pending' | 'resolved').
 * Both require a valid Supabase Auth session belonging to an admin profile.
 */
export default async function handler(req, res) {
  const auth = await requireAdmin(req)
  if (!auth) {
    return res.status(401).json({ error: 'Unauthorized' })
  }

  if (req.method === 'GET') {
    try {
      const messages = await prisma.contactMessage.findMany({
        orderBy: { createdAt: 'desc' },
      })
      return res.status(200).json({ messages, count: messages.length })
    } catch (error) {
      console.error('Failed to fetch contact messages:', error)
      return res.status(500).json({ error: 'Something went wrong while fetching messages.' })
    }
  }

  if (req.method === 'PATCH') {
    const body = typeof req.body === 'string' ? JSON.parse(req.body || '{}') : req.body ?? {}
    const { id, status } = body

    if (!id || !['pending', 'resolved'].includes(status)) {
      return res.status(400).json({ error: 'Invalid id or status.' })
    }

    try {
      const updated = await prisma.contactMessage.update({
        where: { id },
        data: { status },
      })
      return res.status(200).json({ message: updated })
    } catch (error) {
      console.error('Failed to update contact message status:', error)
      return res.status(500).json({ error: 'Something went wrong while updating the message.' })
    }
  }

  res.setHeader('Allow', 'GET, PATCH')
  return res.status(405).json({ error: 'Method not allowed' })
}
