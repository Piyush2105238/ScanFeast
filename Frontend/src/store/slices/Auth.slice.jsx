import { createSlice } from "@reduxjs/toolkit";

const AuthSlice = createSlice({
  name: "auth",
  initialState: {
    restaurant: null,
    token: null,
    isAuthenticated: false,
    error: null,
  },
  reducers: {
    login: (state, action) => {
      state.loading = false;
      state.isAuthenticated = true;
      state.restaurant = action.payload.restaurant;
      state.token = action.payload.token;
      state.error = null;
    },
    logout: (state) => {
      state.restaurant = null;
      state.token = null;
      state.isAuthenticated = false;
      state.loading = false;
      state.error = null;
    },
    setRestaurant: (state, action) => {
      state.restaurant = action.payload.restaurant;
      state.isAuthenticated = true;
    },
  },
});

export const { login, logout, setRestaurant } = AuthSlice.actions;
export default AuthSlice.reducer;
