import { configureStore } from "@reduxjs/toolkit";
import userReducer from "./slices/userSlice";

export const store = configureStore({
  reducer: {
    user: userReducer,
  },
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware({
      serializableCheck: {
        // Ignore these action types
        ignoredActions: ["user/setUser", "user/updateUser"],
        // Ignore these field paths in all actions
        ignoredActionPaths: ["payload.lmpDate", "payload.edd"],
        // Ignore these paths in the state
        ignoredPaths: ["user.user.lmpDate", "user.user.edd"],
      },
    }),
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
