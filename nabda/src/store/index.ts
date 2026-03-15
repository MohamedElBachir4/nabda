import { configureStore } from "@reduxjs/toolkit";
import userReducer from "./slices/userSlice";
import journalReducer from "./slices/journalSlice";
import wellnessReducer from "./slices/wellnessSlice";

export const store = configureStore({
  reducer: {
    user: userReducer,
    journal: journalReducer,
    wellness: wellnessReducer,
  },
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware({
      serializableCheck: {
        ignoredActions: ["user/setUser", "user/updateUser"],
        ignoredActionPaths: ["payload.lmpDate", "payload.edd", "payload.date"],
        ignoredPaths: ["user.user.lmpDate", "user.user.edd"],
      },
    }),
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
