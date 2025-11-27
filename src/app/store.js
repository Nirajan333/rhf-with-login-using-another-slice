import { configureStore } from "@reduxjs/toolkit";
import userReducer from "../features/form/formSlice";
import accessReducer from "../features/form/accessSlice";

export const store = configureStore({
  reducer: {
    user: userReducer,
    access: accessReducer,
  },
});
