import { injectReducer } from './index'
import authReducer from './slices/authSlice'
import adminMessagesReducer from './slices/adminMessagesSlice'

/**
 * Lazily registers the admin-only slices onto the shared store. Called once
 * when the AdminArea chunk mounts — keeps Supabase out of the public bundle.
 */
export function injectAdminReducers() {
  injectReducer('auth', authReducer)
  injectReducer('adminMessages', adminMessagesReducer)
}
