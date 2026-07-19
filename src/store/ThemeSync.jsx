import { useEffect } from 'react'
import { useAppSelector } from './hooks'
import { selectTheme, THEME_STORAGE_KEY } from './slices/themeSlice'

/**
 * Keeps the document's data-theme / color-scheme and localStorage in sync
 * with the Redux theme slice (replaces the old ThemeProvider side-effect).
 */
function ThemeSync() {
  const theme = useAppSelector(selectTheme)

  useEffect(() => {
    const root = document.documentElement
    root.setAttribute('data-theme', theme)
    root.style.colorScheme = theme
    window.localStorage.setItem(THEME_STORAGE_KEY, theme)
  }, [theme])

  return null
}

export default ThemeSync
