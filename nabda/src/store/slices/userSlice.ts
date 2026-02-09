import { createSlice, PayloadAction } from "@reduxjs/toolkit";
import type { User } from "../../types";

interface UserState {
  user: User | null;
  onboardingCompleted: boolean;
}

const initialState: UserState = {
  user: null,
  onboardingCompleted: false,
};

const userSlice = createSlice({
  name: "user",
  initialState,
  reducers: {
    setUser: (state, action: PayloadAction<User>) => {
      state.user = action.payload;
    },
    updateUser: (state, action: PayloadAction<Partial<User>>) => {
      if (state.user) {
        state.user = { ...state.user, ...action.payload };
      }
    },
    setOnboardingCompleted: (state, action: PayloadAction<boolean>) => {
      state.onboardingCompleted = action.payload;
    },
    clearUser: (state) => {
      state.user = null;
      state.onboardingCompleted = false;
    },
  },
});

export const { setUser, updateUser, setOnboardingCompleted, clearUser } =
  userSlice.actions;
export default userSlice.reducer;
