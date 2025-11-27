import { createSlice, nanoid } from "@reduxjs/toolkit";

const initialState = {
  accessUsers: [],
  isAuthenticated: false,
  currentUser: null,
};

export const accessSlice = createSlice({
  name: "access",
  initialState,
  reducers: {
    registerUser: (state, action) => {
      const accessUser = { id: nanoid(), ...action.payload };
      state.accessUsers.push(accessUser);
    },
    loginUser: (state, action) => {
      state.isAuthenticated = true;
      state.currentUser = action.payload;
    },
    logoutUser: (state) => {
      state.isAuthenticated = false;
      state.currentUser = null;
    },
  },
});

export const { registerUser, loginUser, logoutUser } = accessSlice.actions;
export default accessSlice.reducer;