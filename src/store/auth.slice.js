import { createSlice } from "@reduxjs/toolkit";

// a slice to check if a user is authenticated or not
const initialState = {
  status: false, // if user is logged in or not
  userData: {}, // data about the user
};

export const authSlice = createSlice({
  name: "auth",
  initialState,
  reducers: {
    login: (state, action) => {
      state.status = true;
      state.userData = action.payload.userData;
    },
    logout: (state) => {
      state.status = false;
      state.userData = null;
    },
  },
});

export default authSlice.reducer;
export const { login, logout } = authSlice.actions;
