import { createSlice, nanoid } from "@reduxjs/toolkit";

const initialState = {
  users: [],
  selectedUser: null,
};

export const userSlice = createSlice({
  name: "user",
  initialState,
  reducers: {
    addUser: (state, action) => {
      const user = { id: nanoid(), ...action.payload };
      state.users.push(user);
    },
    deleteUser: (state, action) => {
      state.users = state.users.filter((u) => u.id !== action.payload);
    },
    updateUser: (state, action) => {
      const idx = state.users.findIndex((u) => u.id === action.payload.id);
      if (idx >= 0) state.users[idx] = action.payload;
    },
    viewUser: (state, action) => {
      const id = action.payload;
      state.selectedUser = state.users.find((u) => u.id === id) || null;
    },
    clearView: (state) => {
      state.selectedUser = null;
    },
  },
});

export const { addUser, deleteUser, updateUser, viewUser, clearView } =
  userSlice.actions;
export default userSlice.reducer;
