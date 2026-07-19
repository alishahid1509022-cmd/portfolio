import { combineReducers, configureStore } from '@reduxjs/toolkit'
import themeReducer from './slices/themeSlice'

const staticReducers = {
  theme: themeReducer,
}

/**
 * Public-safe store: only the theme slice is registered eagerly so the
 * homepage never downloads Supabase / admin code. Auth + adminMessages
 * are injected on demand by injectAdminReducers (called from AdminArea).
 */
export const store = configureStore({
  reducer: staticReducers,
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware({
      serializableCheck: {
        // Supabase Auth sessions contain non-plain Date/functions — ignore
        // them once the auth slice is injected.
        ignoredActions: [
          'auth/setSession',
          'auth/loadProfile/fulfilled',
          'auth/signIn/fulfilled',
        ],
        ignoredPaths: ['auth.session'],
      },
    }),
})

store.asyncReducers = {}

export function injectReducer(key, reducer) {
  if (store.asyncReducers[key]) return false
  store.asyncReducers[key] = reducer
  store.replaceReducer(
    combineReducers({
      ...staticReducers,
      ...store.asyncReducers,
    }),
  )
  return true
}
