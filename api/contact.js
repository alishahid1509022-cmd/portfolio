import { Resend } from 'resend'
import { prisma } from './_prisma.js'

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

let resendClient = null

function getResendClient() {
  if (!process.env.RESEND_API_KEY) return null
  if (!resendClient) {
    resendClient = new Resend(process.env.RESEND_API_KEY)
  }
  return resendClient
}

function escapeHtml(value) {
  return value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
}

/**
 * Sends an email alert for a new contact submission via Resend.
 * Best-effort only — failures here are logged but never block the
 * response, since the message is already safely stored in the database.
 */
async function sendAlertEmail({ name, email, subject, message }) {
  const client = getResendClient()
  const to = process.env.RESEND_ALERT_TO
  if (!client || !to) return

  await client.emails.send({
    from: process.env.RESEND_ALERT_FROM || 'Portfolio Contact <onboarding@resend.dev>',
    to,
    replyTo: email,
    subject: `New portfolio contact: ${subject}`,
    html: `
      <div style="font-family: sans-serif; max-width: 480px;">
        <h2 style="margin-bottom: 4px;">New contact form submission</h2>
        <p style="color: #666; margin-top: 0;">Someone reached out through your portfolio.</p>
        <table style="width: 100%; border-collapse: collapse; margin-top: 16px;">
          <tr><td style="padding: 6px 0; font-weight: 600; width: 90px;">Name</td><td style="padding: 6px 0;">${escapeHtml(name)}</td></tr>
          <tr><td style="padding: 6px 0; font-weight: 600;">Email</td><td style="padding: 6px 0;">${escapeHtml(email)}</td></tr>
          <tr><td style="padding: 6px 0; font-weight: 600;">Subject</td><td style="padding: 6px 0;">${escapeHtml(subject)}</td></tr>
        </table>
        <p style="font-weight: 600; margin-top: 16px; margin-bottom: 4px;">Message</p>
        <p style="white-space: pre-wrap; color: #333;">${escapeHtml(message)}</p>
      </div>
    `,
  })
}

function validate({ name, email, subject, message }) {
  const errors = {}

  if (!name || typeof name !== 'string' || name.trim().length < 2) {
    errors.name = 'Name must be at least 2 characters.'
  }
  if (!email || typeof email !== 'string' || !EMAIL_PATTERN.test(email.trim())) {
    errors.email = 'A valid email address is required.'
  }
  if (!subject || typeof subject !== 'string' || subject.trim().length === 0) {
    errors.subject = 'Subject is required.'
  }
  if (!message || typeof message !== 'string' || message.trim().length < 10) {
    errors.message = 'Message must be at least 10 characters.'
  }

  return errors
}

/**
 * POST /api/contact — validates and persists a contact form submission
 * to the `contact_messages` table in Supabase via Prisma.
 */
export default async function handler(req, res) {
  if (req.method !== 'POST') {
    res.setHeader('Allow', 'POST')
    return res.status(405).json({ error: 'Method not allowed' })
  }

  const body = typeof req.body === 'string' ? JSON.parse(req.body || '{}') : req.body ?? {}
  const errors = validate(body)

  if (Object.keys(errors).length > 0) {
    return res.status(400).json({ error: 'Validation failed', fields: errors })
  }

  const { name, email, subject, message } = body

  try {
    const saved = await prisma.contactMessage.create({
      data: {
        name: name.trim(),
        email: email.trim(),
        subject: subject.trim(),
        message: message.trim(),
      },
      select: { id: true, createdAt: true },
    })

    // Awaited (not fire-and-forget) so the serverless function doesn't exit
    // before the request completes — but failures here still don't affect
    // the response, since the message is already safely stored above.
    await sendAlertEmail({ name, email, subject, message }).catch((error) => {
      console.error('Failed to send contact alert email:', error)
    })

    return res.status(201).json({ id: saved.id, createdAt: saved.createdAt })
  } catch (error) {
    console.error('Failed to save contact message:', error)
    return res.status(500).json({ error: 'Something went wrong while saving your message. Please try again later.' })
  }
}
