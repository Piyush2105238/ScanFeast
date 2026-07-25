import { configureStore } from '@reduxjs/toolkit'
import AuthSlice from './slices/Auth.slice.jsx'

const store = configureStore({
  reducer: {
    auth: AuthSlice,
  },
})

export default store

