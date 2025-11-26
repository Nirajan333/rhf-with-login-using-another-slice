import { configureStore } from "@reduxjs/toolkit";
import userReducer from "../features/todo/formSlice";

export const store = configureStore({
  reducer: {
    user: userReducer,
  },
});
