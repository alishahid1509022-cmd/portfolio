import { useCallback, useState } from 'react'
import { submitContactMessage } from '@/services/contactApi'
import { sendContactEmail } from '@/services/emailjs'

const INITIAL_VALUES = { name: '', email: '', subject: '', message: '' }

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

function validate(values) {
  const errors = {}

  if (!values.name.trim()) {
    errors.name = 'Please enter your name.'
  } else if (values.name.trim().length < 2) {
    errors.name = 'Name must be at least 2 characters.'
  }

  if (!values.email.trim()) {
    errors.email = 'Please enter your email.'
  } else if (!EMAIL_PATTERN.test(values.email.trim())) {
    errors.email = 'Please enter a valid email address.'
  }

  if (!values.subject.trim()) {
    errors.subject = 'Please add a subject.'
  }

  if (!values.message.trim()) {
    errors.message = 'Please write a message.'
  } else if (values.message.trim().length < 10) {
    errors.message = 'Message should be at least 10 characters.'
  }

  return errors
}

/**
 * Contact form state, validation, and submission handling.
 * On submit: persists the message to the database (Prisma -> Supabase),
 * then best-effort fires an EmailJS notification (failures there don't
 * affect the success state, since the message is already saved).
 * Status transitions: idle -> submitting -> success | error.
 */
export function useContactForm() {
  const [values, setValues] = useState(INITIAL_VALUES)
  const [errors, setErrors] = useState({})
  const [touched, setTouched] = useState({})
  const [status, setStatus] = useState('idle')

  const handleChange = useCallback((event) => {
    const { name, value } = event.target
    setValues((prev) => ({ ...prev, [name]: value }))
  }, [])

  const handleBlur = useCallback((event) => {
    const { name } = event.target
    setTouched((prev) => ({ ...prev, [name]: true }))
    setErrors(validate(values))
  }, [values])

  const reset = useCallback(() => {
    setValues(INITIAL_VALUES)
    setErrors({})
    setTouched({})
    setStatus('idle')
  }, [])

  const handleSubmit = useCallback(async (event) => {
    event.preventDefault()

    const validationErrors = validate(values)
    setErrors(validationErrors)
    setTouched({ name: true, email: true, subject: true, message: true })

    if (Object.keys(validationErrors).length > 0) {
      return
    }

    setStatus('submitting')

    try {
      await submitContactMessage(values)
      setStatus('success')
      setValues(INITIAL_VALUES)
      setTouched({})

      sendContactEmail(values).catch((err) => {
        console.warn('Email notification failed (message was still saved):', err)
      })
    } catch (err) {
      setStatus('error')
      console.error('Contact form submission failed:', err)
    }
  }, [values])

  return {
    values,
    errors,
    touched,
    status,
    handleChange,
    handleBlur,
    handleSubmit,
    reset,
  }
}
