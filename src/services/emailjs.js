/**
 * EmailJS integration — ready to go live once credentials are added.
 *
 * Setup:
 * 1. Create a free account at https://www.emailjs.com/
 * 2. Add a service + email template with fields: name, email, subject, message
 * 3. Add these to a `.env.local` file at the project root:
 *      VITE_EMAILJS_SERVICE_ID=your_service_id
 *      VITE_EMAILJS_TEMPLATE_ID=your_template_id
 *      VITE_EMAILJS_PUBLIC_KEY=your_public_key
 *
 * Until configured, submissions are simulated locally so the UI/UX
 * (loading, success, error states) can be fully demoed without a backend.
 */

const SERVICE_ID = import.meta.env.VITE_EMAILJS_SERVICE_ID
const TEMPLATE_ID = import.meta.env.VITE_EMAILJS_TEMPLATE_ID
const PUBLIC_KEY = import.meta.env.VITE_EMAILJS_PUBLIC_KEY

const isConfigured = Boolean(SERVICE_ID && TEMPLATE_ID && PUBLIC_KEY)

async function simulateSend(values) {
  console.info(
    '[emailjs] Not configured — simulating a successful send. Add VITE_EMAILJS_* env vars to go live.',
    values,
  )
  await new Promise((resolve) => setTimeout(resolve, 1100))
  return { status: 200, text: 'SIMULATED_OK' }
}

export async function sendContactEmail(values) {
  if (!isConfigured) {
    return simulateSend(values)
  }

  const emailjs = await import('@emailjs/browser')

  return emailjs.send(
    SERVICE_ID,
    TEMPLATE_ID,
    {
      from_name: values.name,
      from_email: values.email,
      subject: values.subject,
      message: values.message,
    },
    { publicKey: PUBLIC_KEY },
  )
}

export const emailjsConfigured = isConfigured
