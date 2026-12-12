import { createSlice } from "@reduxjs/toolkit";

const authSlice = createSlice({
  name: "auth",
  initialState: {
    user: null,
    JWT_TOKEN: null,
    loading: true,
  },
  reducers: {
    login: (state, action) => {
      state.JWT_TOKEN = action.payload.JWT_TOKEN;
      state.user = action.payload.user;
    },
    logout: (state, action) => {
      state.JWT_TOKEN = "";
      state.user = null;
      localStorage.removeItem("JWT_TOKEN");
    },
    setLoading: (state, action) => {
      state.loading = action.payload;
    },
  },
});

export const { login, logout, setLoading } = authSlice.actions;

export default authSlice.reducer;
