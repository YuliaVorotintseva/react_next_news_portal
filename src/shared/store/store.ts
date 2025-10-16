import { configureStore } from "@reduxjs/toolkit";

import { CoreAPI } from "./api/CoreAPI";

export const makeStore = () =>
  configureStore({
    reducer: {
      [CoreAPI.reducerPath]: CoreAPI.reducer,
    },
    middleware: (getDefaultMiddleware) =>
      getDefaultMiddleware().concat(CoreAPI.middleware),
  });

export type AppStore = ReturnType<typeof makeStore>;
export type RootState = ReturnType<AppStore["getState"]>;
export type AppDispatch = AppStore["dispatch"];
