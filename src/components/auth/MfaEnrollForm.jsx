import { useEffect, useState } from 'react'
import { FaShieldHalved } from 'react-icons/fa6'
import { Button, InputField } from '@/components/ui'

/**
 * First-time TOTP enrollment: shows QR + secret, then verifies a code to
 * activate the factor and upgrade the session to AAL2.
 */
function MfaEnrollForm({ beginEnrollment, onConfirm, onBack, confirming, backLabel }) {
  const [factorId, setFactorId] = useState('')
  const [qrCode, setQrCode] = useState('')
  const [secret, setSecret] = useState('')
  const [code, setCode] = useState('')
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    let active = true
    ;(async () => {
      try {
        const data = await beginEnrollment()
        if (!active) return
        setFactorId(data.factorId)
        setQrCode(data.qrCode)
        setSecret(data.secret)
      } catch (err) {
        if (active) setError(err.message || 'Could not start authenticator setup.')
      } finally {
        if (active) setLoading(false)
      }
    })()
    return () => {
      active = false
    }
  }, [beginEnrollment])

  const handleSubmit = async (event) => {
    event.preventDefault()
    setError('')
    const trimmed = code.trim()
    if (!/^\d{6}$/.test(trimmed)) {
      setError('Enter the 6-digit code from your authenticator app.')
      return
    }
    try {
      await onConfirm(factorId, trimmed)
    } catch (err) {
      setError(err.message || 'Invalid or expired code. Please try again.')
    }
  }

  if (loading) {
    return (
      <div className="flex flex-col items-center gap-3 py-8">
        <div className="size-8 animate-spin rounded-full border-2 border-border-strong border-t-primary" />
        <p className="text-body-sm text-foreground-subtle">Preparing authenticator setup…</p>
      </div>
    )
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4" noValidate>
      <div className="mb-1 flex size-11 items-center justify-center rounded-xl bg-primary-subtle text-primary">
        <FaShieldHalved className="size-4" aria-hidden="true" />
      </div>
      <div>
        <h2 className="text-heading-md">Set up two-factor auth</h2>
        <p className="text-body-sm mt-2 text-foreground-subtle">
          Scan this QR code with Google Authenticator, 1Password, Authy, or any TOTP app. Then enter
          the 6-digit code to finish setup.
        </p>
      </div>

      {qrCode && (
        <div className="flex justify-center rounded-xl border border-border-subtle bg-white p-3">
          <img src={qrCode} alt="Authenticator QR code" className="size-44" />
        </div>
      )}

      {secret && (
        <p className="text-caption text-center text-foreground-subtle">
          Can&apos;t scan? Enter this key manually:{' '}
          <span className="font-mono text-foreground">{secret}</span>
        </p>
      )}

      <InputField
        id="mfa-enroll-code"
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

      <Button
        type="submit"
        variant="primary"
        size="lg"
        className="w-full"
        loading={confirming}
        disabled={!factorId}
      >
        {confirming ? 'Enabling...' : 'Enable 2FA'}
      </Button>

      {onBack && (
        <button
          type="button"
          onClick={onBack}
          className="text-body-sm w-full text-center text-foreground-subtle transition-colors hover:text-foreground"
        >
          {backLabel || 'Cancel'}
        </button>
      )}
    </form>
  )
}

export default MfaEnrollForm
