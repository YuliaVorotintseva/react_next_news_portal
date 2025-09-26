import { configureStore } from "@reduxjs/toolkit";

import { AuthAPI } from "./api/AuthAPI";
import { UsersAPI } from "./api/UsersAPI";
import { NewsAPI } from "./api/NewsAPI";

export const store = configureStore({
  reducer: {
    [AuthAPI.reducerPath]: AuthAPI.reducer,
    [UsersAPI.reducerPath]: UsersAPI.reducer,
    [NewsAPI.reducerPath]: NewsAPI.reducer,
  },
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware().concat(
      AuthAPI.middleware,
      UsersAPI.middleware,
      NewsAPI.middleware,
    ),
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
