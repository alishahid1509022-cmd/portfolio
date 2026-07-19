import { useEffect, useState } from 'react'
import { Navigate, useLocation, useNavigate, Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { FaLock, FaArrowLeft, FaCircleExclamation, FaHourglassHalf } from 'react-icons/fa6'
import { Button, InputField } from '@/components/ui'
import MfaEnrollForm from '@/components/auth/MfaEnrollForm'
import MfaVerifyForm from '@/components/auth/MfaVerifyForm'
import { useAuth } from '@/hooks/useAuth'
import { useRecaptcha } from '@/hooks/useRecaptcha'

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

function getErrorMessage(error) {
  if (!error) return ''
  if (error.reason) return error.message
  return 'Something went wrong signing you in. Please try again.'
}

function formatCountdown(seconds) {
  const minutes = Math.floor(seconds / 60)
  const remaining = seconds % 60
  if (minutes > 0) {
    return `${minutes}m ${remaining}s`
  }
  return `${remaining}s`
}

function Login() {
  const {
    status,
    isAdmin,
    isMfaVerified,
    signIn,
    completeMfa,
    beginMfaEnrollment,
    finishMfaEnrollment,
    signOut,
  } = useAuth()
  const navigate = useNavigate()
  const location = useLocation()
  const { getToken: getRecaptchaToken } = useRecaptcha()

  const [step, setStep] = useState('password') // password | mfa | setup
  const [factorId, setFactorId] = useState(null)
  const [values, setValues] = useState({ email: '', password: '' })
  const [errors, setErrors] = useState({})
  const [submitting, setSubmitting] = useState(false)
  const [formError, setFormError] = useState('')
  const [lockedUntil, setLockedUntil] = useState(null)
  const [now, setNow] = useState(() => Date.now())

  useEffect(() => {
    document.title = 'Admin Login'
  }, [])

  useEffect(() => {
    if (!lockedUntil) return
    const interval = setInterval(() => {
      if (Date.now() >= lockedUntil) {
        setLockedUntil(null)
        setFormError('')
        clearInterval(interval)
      } else {
        setNow(Date.now())
      }
    }, 1000)
    return () => clearInterval(interval)
  }, [lockedUntil])

  // Resume MFA mid-flow if the user refreshed with an AAL1 admin session.
  useEffect(() => {
    if (status !== 'authenticated' || !isAdmin || isMfaVerified) return
    if (step !== 'password') return

    let active = true
    ;(async () => {
      try {
        const { supabase } = await import('@/lib/supabaseClient')
        const { data } = await supabase.auth.mfa.listFactors()
        if (!active) return
        if ((data?.totp || []).length > 0) {
          setFactorId(data.totp[0].id)
          setStep('mfa')
        } else {
          setStep('setup')
        }
      } catch {
        setStep('setup')
      }
    })()

    return () => {
      active = false
    }
  }, [status, isAdmin, isMfaVerified, step])

  const secondsRemaining = lockedUntil ? Math.max(0, Math.ceil((lockedUntil - now) / 1000)) : 0
  const isLocked = lockedUntil !== null && secondsRemaining > 0

  if (status === 'authenticated' && isAdmin && isMfaVerified) {
    const redirectTo = location.state?.from?.pathname || '/admin/dashboard'
    return <Navigate to={redirectTo} replace />
  }

  const handleChange = (event) => {
    const { name, value } = event.target
    setValues((prev) => ({ ...prev, [name]: value }))
  }

  const validate = () => {
    const nextErrors = {}
    if (!values.email.trim()) {
      nextErrors.email = 'Please enter your email.'
    } else if (!EMAIL_PATTERN.test(values.email.trim())) {
      nextErrors.email = 'Please enter a valid email address.'
    }
    if (!values.password) {
      nextErrors.password = 'Please enter your password.'
    }
    return nextErrors
  }

  const goToDashboard = () => {
    navigate(location.state?.from?.pathname || '/admin/dashboard', { replace: true })
  }

  const handlePasswordSubmit = async (event) => {
    event.preventDefault()
    if (isLocked) return
    setFormError('')

    const validationErrors = validate()
    setErrors(validationErrors)
    if (Object.keys(validationErrors).length > 0) return

    setSubmitting(true)
    try {
      const recaptchaToken = await getRecaptchaToken('login')
      const result = await signIn(values.email.trim(), values.password, recaptchaToken)
      setFactorId(result.factorId || null)
      if (result.mfa === 'required') {
        setStep('mfa')
      } else {
        setStep('setup')
      }
    } catch (error) {
      if (error.reason === 'rate_limited' && error.retryAfterSeconds) {
        setLockedUntil(Date.now() + error.retryAfterSeconds * 1000)
        setNow(Date.now())
      }
      setFormError(getErrorMessage(error))
    } finally {
      setSubmitting(false)
    }
  }

  const handleMfaVerify = async (code) => {
    setSubmitting(true)
    try {
      await completeMfa(factorId, code)
      goToDashboard()
    } finally {
      setSubmitting(false)
    }
  }

  const handleMfaEnrollConfirm = async (enrollFactorId, code) => {
    setSubmitting(true)
    try {
      await finishMfaEnrollment(enrollFactorId, code)
      goToDashboard()
    } finally {
      setSubmitting(false)
    }
  }

  const handleBackToPassword = async () => {
    await signOut()
    setStep('password')
    setFactorId(null)
    setFormError('')
  }

  return (
    <div className="flex min-h-screen items-center justify-center bg-background px-4">
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
        className="w-full max-w-sm"
      >
        <div className="surface-card p-6 sm:p-8">
          {step === 'password' && (
            <>
              <div className="mb-5 flex size-11 items-center justify-center rounded-xl bg-primary-subtle text-primary">
                <FaLock className="size-4" aria-hidden="true" />
              </div>
              <h1 className="text-heading-md">Admin login</h1>
              <p className="text-body-sm mt-2 text-foreground-subtle">
                Sign in with your password, then confirm with your authenticator app.
              </p>

              {formError && (
                <div
                  role="alert"
                  className="mt-5 flex items-center gap-3 rounded-xl border border-error/30 bg-error-muted px-4 py-3 text-error"
                >
                  {isLocked ? (
                    <FaHourglassHalf className="size-4 shrink-0" aria-hidden="true" />
                  ) : (
                    <FaCircleExclamation className="size-4 shrink-0" aria-hidden="true" />
                  )}
                  <p className="text-body-sm font-medium">
                    {formError}
                    {isLocked && <> Try again in {formatCountdown(secondsRemaining)}.</>}
                  </p>
                </div>
              )}

              <form onSubmit={handlePasswordSubmit} noValidate className="mt-6 space-y-4">
                <InputField
                  id="login-email"
                  name="email"
                  type="email"
                  label="Email"
                  required
                  placeholder="admin@example.com"
                  value={values.email}
                  onChange={handleChange}
                  error={errors.email}
                  autoComplete="email"
                  autoFocus
                />
                <InputField
                  id="login-password"
                  name="password"
                  type="password"
                  label="Password"
                  required
                  placeholder="••••••••"
                  value={values.password}
                  onChange={handleChange}
                  error={errors.password}
                  autoComplete="current-password"
                />
                <Button
                  type="submit"
                  variant="primary"
                  size="lg"
                  className="w-full"
                  loading={submitting}
                  disabled={isLocked}
                >
                  {isLocked
                    ? `Try again in ${formatCountdown(secondsRemaining)}`
                    : submitting
                      ? 'Signing in...'
                      : 'Continue'}
                </Button>
              </form>
            </>
          )}

          {step === 'mfa' && (
            <MfaVerifyForm
              onSubmit={handleMfaVerify}
              onBack={handleBackToPassword}
              submitting={submitting}
            />
          )}

          {step === 'setup' && (
            <MfaEnrollForm
              beginEnrollment={beginMfaEnrollment}
              onConfirm={handleMfaEnrollConfirm}
              onBack={handleBackToPassword}
              confirming={submitting}
            />
          )}

          {step === 'password' && (
            <p className="text-caption mt-4">
              This site is protected by reCAPTCHA and the Google{' '}
              <a
                href="https://policies.google.com/privacy"
                target="_blank"
                rel="noopener noreferrer"
                className="underline hover:text-foreground"
              >
                Privacy Policy
              </a>{' '}
              and{' '}
              <a
                href="https://policies.google.com/terms"
                target="_blank"
                rel="noopener noreferrer"
                className="underline hover:text-foreground"
              >
                Terms of Service
              </a>{' '}
              apply.
            </p>
          )}

          <Link
            to="/"
            className="text-body-sm mt-6 inline-flex items-center gap-2 text-foreground-subtle transition-colors hover:text-foreground"
          >
            <FaArrowLeft className="size-3" aria-hidden="true" />
            Back to portfolio
          </Link>
        </div>
      </motion.div>
    </div>
  )
}

export default Login
