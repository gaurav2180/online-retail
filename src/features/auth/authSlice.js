import { createSlice, createAsyncThunk } from '@reduxjs/toolkit'
import * as authAPI from './authAPI'

const initialState = {
  user: null,
  token: localStorage.getItem('token'),
  loading: false,
  error: null
}

export const login = createAsyncThunk('auth/login', authAPI.login)
export const register = createAsyncThunk('auth/register', authAPI.register)
export const fetchProfile = createAsyncThunk('auth/fetchProfile', authAPI.getProfile)

const authSlice = createSlice({
  name: 'auth',
  initialState,
  reducers: {
    logout(state) {
      state.user = null
      state.token = null
      localStorage.removeItem('token')
    }
  },
  extraReducers: (builder) => {
    builder
      // LOGIN
      .addCase(login.pending, (state) => {
        state.loading = true; state.error = null
      })
      .addCase(login.fulfilled, (state, action) => {
        state.loading = false; state.token = action.payload.token
        localStorage.setItem('token', action.payload.token)
      })
      .addCase(login.rejected, (state, action) => {
        state.loading = false; state.error = action.error.message
      })
      // REGISTER
      .addCase(register.pending, (state) => { state.loading = true; state.error = null })
      .addCase(register.fulfilled, (state, action) => { state.loading = false })
      .addCase(register.rejected, (state, action) => { state.loading = false; state.error = action.error.message })
      // FETCH PROFILE
      .addCase(fetchProfile.pending, (state) => { state.loading = true; state.error = null })
      .addCase(fetchProfile.fulfilled, (state, action) => {
        state.loading = false; state.user = action.payload
      })
      .addCase(fetchProfile.rejected, (state, action) => {
        state.loading = false; state.error = action.error.message
      })
  }
})

export const { logout } = authSlice.actions
export default authSlice.reducer