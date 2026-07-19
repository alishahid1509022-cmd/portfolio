import { useState } from 'react'
import { FaShieldHalved } from 'react-icons/fa6'
import { Button, InputField } from '@/components/ui'

function MfaVerifyForm({ onSubmit, onBack, submitting }) {
  const [code, setCode] = useState('')
  const [error, setError] = useState('')

  const handleSubmit = async (event) => {
    event.preventDefault()
    setError('')
    const trimmed = code.trim()
    if (!/^\d{6}$/.test(trimmed)) {
      setError('Enter the 6-digit code from your authenticator app.')
      return
    }
    try {
      await onSubmit(trimmed)
    } catch (err) {
      setError(err.message || 'Invalid or expired code. Please try again.')
    }
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4" noValidate>
      <div className="mb-1 flex size-11 items-center justify-center rounded-xl bg-primary-subtle text-primary">
        <FaShieldHalved className="size-4" aria-hidden="true" />
      </div>
      <div>
        <h2 className="text-heading-md">Two-factor authentication</h2>
        <p className="text-body-sm mt-2 text-foreground-subtle">
          Open your authenticator app and enter the 6-digit code for this account.
        </p>
      </div>

      <InputField
        id="mfa-code"
        name="code"
        label="Authentication code"
        required
        inputMode="numeric"
        autoComplete="one-time-code"
        placeholder="123456"
        value={code}
        onChange={(e) => setCode(e.target.value.replace(/\D/g, '').slice(0, 6))}
        error={error}
        autoFocus
      />

      <Button type="submit" variant="primary" size="lg" className="w-full" loading={submitting}>
        {submitting ? 'Verifying...' : 'Verify and continue'}
      </Button>

      {onBack && (
        <button
          type="button"
          onClick={onBack}
          className="text-body-sm w-full text-center text-foreground-subtle transition-colors hover:text-foreground"
        >
          Use a different account
        </button>
      )}
    </form>
  )
}

export default MfaVerifyForm
