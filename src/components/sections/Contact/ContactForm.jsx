import { AnimatePresence, motion } from 'framer-motion'
import { FaPaperPlane, FaCircleCheck, FaCircleExclamation } from 'react-icons/fa6'
import { InputField, Textarea, Label, InputHelper, Button, Reveal } from '@/components/ui'
import { useContactForm } from '@/hooks'

function StatusBanner({ status }) {
  if (status !== 'success' && status !== 'error') return null

  const isSuccess = status === 'success'

  return (
    <motion.div
      role="alert"
      initial={{ opacity: 0, y: -8, height: 0 }}
      animate={{ opacity: 1, y: 0, height: 'auto' }}
      exit={{ opacity: 0, y: -8, height: 0 }}
      transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
      className={`mb-5 flex items-center gap-3 overflow-hidden rounded-xl border px-4 py-3 ${
        isSuccess
          ? 'border-success/30 bg-success-muted text-success'
          : 'border-error/30 bg-error-muted text-error'
      }`}
    >
      {isSuccess ? (
        <FaCircleCheck className="size-4 shrink-0" aria-hidden="true" />
      ) : (
        <FaCircleExclamation className="size-4 shrink-0" aria-hidden="true" />
      )}
      <p className="text-body-sm font-medium">
        {isSuccess
          ? 'Message sent successfully! I\u2019ll get back to you soon.'
          : 'Something went wrong sending your message. Please try again or email me directly.'}
      </p>
    </motion.div>
  )
}

function ContactForm() {
  const { values, errors, touched, status, handleChange, handleBlur, handleSubmit } = useContactForm()

  const fieldError = (name) => (touched[name] ? errors[name] : undefined)

  return (
    <Reveal delay={0.1}>
      <form
        onSubmit={handleSubmit}
        noValidate
        aria-label="Contact form"
        className="surface-card p-6 sm:p-8"
      >
        <AnimatePresence mode="wait">
          <StatusBanner key={status} status={status} />
        </AnimatePresence>

        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
          <InputField
            id="contact-name"
            name="name"
            label="Name"
            required
            placeholder="Your name"
            value={values.name}
            onChange={handleChange}
            onBlur={handleBlur}
            error={fieldError('name')}
            autoComplete="name"
          />
          <InputField
            id="contact-email"
            name="email"
            type="email"
            label="Email"
            required
            placeholder="you@example.com"
            value={values.email}
            onChange={handleChange}
            onBlur={handleBlur}
            error={fieldError('email')}
            autoComplete="email"
          />
        </div>

        <div className="mt-5">
          <InputField
            id="contact-subject"
            name="subject"
            label="Subject"
            required
            placeholder="What's this about?"
            value={values.subject}
            onChange={handleChange}
            onBlur={handleBlur}
            error={fieldError('subject')}
          />
        </div>

        <div className="mt-5">
          <Label htmlFor="contact-message" variant="required">Message</Label>
          <Textarea
            id="contact-message"
            name="message"
            placeholder="Tell me about your project or opportunity..."
            value={values.message}
            onChange={handleChange}
            onBlur={handleBlur}
            error={Boolean(fieldError('message'))}
            rows={5}
          />
          {fieldError('message') && (
            <InputHelper error>{fieldError('message')}</InputHelper>
          )}
        </div>

        <Button
          type="submit"
          variant="primary"
          size="lg"
          className="mt-6 w-full"
          loading={status === 'submitting'}
        >
          {status !== 'submitting' && <FaPaperPlane className="size-3.5" />}
          {status === 'submitting' ? 'Sending...' : 'Send Message'}
        </Button>
      </form>
    </Reveal>
  )
}

export default ContactForm
