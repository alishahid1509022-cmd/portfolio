import { createAsyncThunk, createSlice } from '@reduxjs/toolkit'
import { fetchContactMessages, updateContactMessageStatus } from '@/services/adminApi'

/**
 * Admin-only slice for contact submissions. Shared by Dashboard + Queries so
 * both stay in sync without each owning a separate poll.
 */
export const fetchMessages = createAsyncThunk(
  'adminMessages/fetch',
  async (_, { rejectWithValue }) => {
    try {
      const data = await fetchContactMessages()
      return data.messages
    } catch (error) {
      return rejectWithValue(error.message || 'Failed to load messages')
    }
  },
)

export const updateMessageStatus = createAsyncThunk(
  'adminMessages/updateStatus',
  async ({ id, status }, { rejectWithValue }) => {
    try {
      await updateContactMessageStatus(id, status)
      return { id, status }
    } catch (error) {
      return rejectWithValue(error.message || 'Failed to update message status')
    }
  },
)

const adminMessagesSlice = createSlice({
  name: 'adminMessages',
  initialState: {
    items: null,
    error: '',
    refreshing: false,
  },
  reducers: {
    clearMessagesError(state) {
      state.error = ''
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchMessages.pending, (state, action) => {
        // Silent polls (meta.arg === { silent: true }) skip the spinner.
        if (!action.meta.arg?.silent) {
          state.refreshing = true
        }
      })
      .addCase(fetchMessages.fulfilled, (state, action) => {
        state.items = action.payload
        state.error = ''
        state.refreshing = false
      })
      .addCase(fetchMessages.rejected, (state, action) => {
        state.error = action.payload || 'Failed to load messages'
        state.refreshing = false
      })
      .addCase(updateMessageStatus.fulfilled, (state, action) => {
        const { id, status } = action.payload
        if (!state.items) return
        state.items = state.items.map((message) =>
          message.id === id ? { ...message, status } : message,
        )
      })
  },
})

export const { clearMessagesError } = adminMessagesSlice.actions

export const selectAdminMessages = (state) => state.adminMessages?.items ?? null
export const selectAdminMessagesError = (state) => state.adminMessages?.error ?? ''
export const selectAdminMessagesRefreshing = (state) =>
  state.adminMessages?.refreshing ?? false

export default adminMessagesSlice.reducer
