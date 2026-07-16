import { useCallback, useEffect, useRef, useState } from 'react'

const SITE_KEY = import.meta.env.VITE_RECAPTCHA_SITE_KEY
const SCRIPT_ID = 'recaptcha-v3-script'

function loadScript(siteKey) {
  return new Promise((resolve, reject) => {
    if (window.grecaptcha?.execute) {
      resolve(window.grecaptcha)
      return
    }

    const existing = document.getElementById(SCRIPT_ID)
    if (existing) {
      existing.addEventListener('load', () => resolve(window.grecaptcha), { once: true })
      existing.addEventListener('error', reject, { once: true })
      return
    }

    const script = document.createElement('script')
    script.id = SCRIPT_ID
    script.src = `https://www.google.com/recaptcha/api.js?render=${siteKey}`
    script.async = true
    script.defer = true
    script.onload = () => resolve(window.grecaptcha)
    script.onerror = reject
    document.head.appendChild(script)
  })
}

/**
 * Loads Google reCAPTCHA v3 on demand (only when the login page mounts,
 * never on the public site) and exposes `getToken(action)` to fetch a
 * fresh, single-use token right before a protected request. The token is
 * meaningless on its own — the server verifies it with Google before
 * trusting it (see api/_recaptcha.js).
 */
export function useRecaptcha() {
  const [ready, setReady] = useState(false)
  const [unavailable, setUnavailable] = useState(() => {
    if (!SITE_KEY) {
      console.error('Missing VITE_RECAPTCHA_SITE_KEY — reCAPTCHA will be skipped.')
      return true
    }
    return false
  })
  const grecaptchaRef = useRef(null)

  useEffect(() => {
    if (!SITE_KEY) return

    let active = true
    loadScript(SITE_KEY)
      .then((grecaptcha) => {
        if (!active) return
        grecaptcha.ready(() => {
          if (!active) return
          grecaptchaRef.current = grecaptcha
          setReady(true)
        })
      })
      .catch(() => {
        if (active) setUnavailable(true)
      })

    return () => {
      active = false
    }
  }, [])

  const getToken = useCallback(
    async (action = 'login') => {
      if (unavailable || !SITE_KEY) return null
      if (!grecaptchaRef.current) return null
      try {
        return await grecaptchaRef.current.execute(SITE_KEY, { action })
      } catch (error) {
        console.error('Failed to get reCAPTCHA token:', error)
        return null
      }
    },
    [unavailable],
  )

  return { ready, unavailable, getToken }
}
