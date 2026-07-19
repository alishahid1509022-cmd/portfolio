import { useCallback } from 'react'
import { useAppDispatch, useAppSelector } from '@/store/hooks'
import {
  selectTheme,
  setTheme as setThemeAction,
  toggleTheme as toggleThemeAction,
} from '@/store/slices/themeSlice'

export function useTheme() {
  const theme = useAppSelector(selectTheme)
  const dispatch = useAppDispatch()

  const toggleTheme = useCallback(() => {
    dispatch(toggleThemeAction())
  }, [dispatch])

  const setTheme = useCallback(
    (next) => {
      dispatch(setThemeAction(next))
    },
    [dispatch],
  )

  return { theme, toggleTheme, setTheme }
}
