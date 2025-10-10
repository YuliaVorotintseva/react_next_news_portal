import { configureStore } from "@reduxjs/toolkit";

import { AuthAPI } from "./api/AuthAPI";
import { UsersAPI } from "./api/UsersAPI";
import { NewsAPI } from "./api/NewsAPI";
import { NewsServerAPI } from "./api/NewsServerAPI";

export const makeStore = () =>
  configureStore({
    reducer: {
      [AuthAPI.reducerPath]: AuthAPI.reducer,
      [UsersAPI.reducerPath]: UsersAPI.reducer,
      [NewsAPI.reducerPath]: NewsAPI.reducer,
      [NewsServerAPI.reducerPath]: NewsServerAPI.reducer,
    },
    middleware: (getDefaultMiddleware) =>
      getDefaultMiddleware().concat(
        AuthAPI.middleware,
        UsersAPI.middleware,
        NewsAPI.middleware,
        NewsServerAPI.middleware,
      ),
  });

export type AppStore = ReturnType<typeof makeStore>;
export type RootState = ReturnType<AppStore["getState"]>;
export type AppDispatch = AppStore["dispatch"];
