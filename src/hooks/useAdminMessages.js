import { useCallback } from 'react'
import { useAppDispatch, useAppSelector } from '@/store/hooks'
import {
  fetchMessages,
  selectAdminMessages,
  selectAdminMessagesError,
  selectAdminMessagesRefreshing,
  updateMessageStatus,
} from '@/store/slices/adminMessagesSlice'

/**
 * Reads admin contact messages from the Redux store. Polling is owned by
 * AdminStateProvider so Dashboard and Queries share one live feed.
 */
export function useAdminMessages() {
  const dispatch = useAppDispatch()
  const messages = useAppSelector(selectAdminMessages)
  const error = useAppSelector(selectAdminMessagesError)
  const refreshing = useAppSelector(selectAdminMessagesRefreshing)

  const refresh = useCallback(
    async (options) => {
      // Guard against onClick event objects being passed as the first arg.
      const silent = options && typeof options === 'object' && 'silent' in options
        ? Boolean(options.silent)
        : false
      await dispatch(fetchMessages({ silent }))
    },
    [dispatch],
  )

  const setStatus = useCallback(
    async (id, status) => {
      await dispatch(updateMessageStatus({ id, status })).unwrap()
    },
    [dispatch],
  )

  return { messages, error, refreshing, refresh, setStatus }
}
