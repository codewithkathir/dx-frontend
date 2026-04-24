import { createSlice, PayloadAction } from "@reduxjs/toolkit";
import { AuthState, User } from "@apps/type/admin-types";
import { getAuth } from "@shared/src/utils/auth/authStorage";

const persistedUser = getAuth(); // 👈 LOAD FROM STORAGE

const initialState: AuthState = {
  user: persistedUser, // 👈 NOT null anymore
};

const authSlice = createSlice({
  name: "auth",
  initialState,
  reducers: {
    setAuth: (state, action: PayloadAction<{ user: User }>) => {
      state.user = action.payload.user;
    },
    logout: (state) => {
      state.user = null;
    },
  },
});

export const { setAuth, logout } = authSlice.actions;
export default authSlice.reducer;
