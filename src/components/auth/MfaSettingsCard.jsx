import { useState } from 'react'
import { FaShieldHalved, FaCircleCheck, FaCircleXmark } from 'react-icons/fa6'
import { Button, Card, InputField } from '@/components/ui'
import MfaEnrollForm from '@/components/auth/MfaEnrollForm'
import { useAuth } from '@/hooks/useAuth'

/**
 * Dashboard control to turn TOTP 2FA on or off for the admin account.
 */
function MfaSettingsCard() {
  const {
    mfaEnabled,
    beginMfaEnrollment,
    finishMfaEnrollment,
    turnOffMfa,
  } = useAuth()

  const [mode, setMode] = useState('idle') // idle | enable | disable
  const [code, setCode] = useState('')
  const [error, setError] = useState('')
  const [busy, setBusy] = useState(false)
  const [notice, setNotice] = useState('')

  const reset = () => {
    setMode('idle')
    setCode('')
    setError('')
    setBusy(false)
  }

  const handleDisable = async (event) => {
    event.preventDefault()
    setError('')
    const trimmed = code.trim()
    if (!/^\d{6}$/.test(trimmed)) {
      setError('Enter the 6-digit code from your authenticator app.')
      return
    }

    setBusy(true)
    try {
      await turnOffMfa(trimmed)
      setNotice('Two-factor authentication is now disabled.')
      reset()
    } catch (err) {
      setError(err.message || 'Could not disable 2FA.')
      setBusy(false)
    }
  }

  const handleEnableConfirm = async (factorId, enrollCode) => {
    setBusy(true)
    setError('')
    try {
      await finishMfaEnrollment(factorId, enrollCode)
      setNotice('Two-factor authentication is now enabled.')
      reset()
    } catch (err) {
      setError(err.message || 'Could not enable 2FA.')
      setBusy(false)
      throw err
    }
  }

  return (
    <Card className="p-5 sm:p-6">
      <div className="flex flex-wrap items-start justify-between gap-4">
        <div className="flex items-start gap-3">
          <div className="flex size-10 items-center justify-center rounded-xl bg-primary-subtle text-primary">
            <FaShieldHalved className="size-4" aria-hidden="true" />
          </div>
          <div>
            <h2 className="text-heading-sm">Two-factor authentication</h2>
            <p className="text-body-sm mt-1 text-foreground-subtle">
              Require an authenticator app code after your password when signing in.
            </p>
            <p
              className={`text-caption mt-2 inline-flex items-center gap-1.5 font-medium ${
                mfaEnabled ? 'text-success' : 'text-foreground-subtle'
              }`}
            >
              {mfaEnabled ? (
                <>
                  <FaCircleCheck className="size-3.5" aria-hidden="true" />
                  Currently enabled
                </>
              ) : (
                <>
                  <FaCircleXmark className="size-3.5" aria-hidden="true" />
                  Currently disabled
                </>
              )}
            </p>
          </div>
        </div>

        {mode === 'idle' && (
          <Button
            type="button"
            variant={mfaEnabled ? 'secondary' : 'primary'}
            size="sm"
            onClick={() => {
              setNotice('')
              setError('')
              setMode(mfaEnabled ? 'disable' : 'enable')
            }}
          >
            {mfaEnabled ? 'Disable 2FA' : 'Enable 2FA'}
          </Button>
        )}
      </div>

      {notice && (
        <p className="text-body-sm mt-4 rounded-xl border border-success/30 bg-success-muted px-4 py-3 text-success">
          {notice}
        </p>
      )}

      {mode === 'enable' && (
        <div className="mt-5 border-t border-border-subtle pt-5">
          <MfaEnrollForm
            beginEnrollment={beginMfaEnrollment}
            onConfirm={handleEnableConfirm}
            onBack={reset}
            confirming={busy}
            backLabel="Cancel"
          />
          {error && (
            <p className="text-caption mt-3 text-error" role="alert">
              {error}
            </p>
          )}
        </div>
      )}

      {mode === 'disable' && (
        <form onSubmit={handleDisable} className="mt-5 space-y-4 border-t border-border-subtle pt-5">
          <p className="text-body-sm text-foreground-subtle">
            Enter a current authenticator code to confirm you want to turn 2FA off.
          </p>
          <InputField
            id="disable-mfa-code"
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
          <div className="flex flex-wrap gap-2">
            <Button type="submit" variant="primary" size="md" loading={busy}>
              Confirm disable
            </Button>
            <Button type="button" variant="secondary" size="md" onClick={reset} disabled={busy}>
              Cancel
            </Button>
          </div>
        </form>
      )}
    </Card>
  )
}

export default MfaSettingsCard
