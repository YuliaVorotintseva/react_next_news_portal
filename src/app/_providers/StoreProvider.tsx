"use client";

import { FC, ReactNode, useRef } from "react";
import { Provider } from "react-redux";

import { makeStore, AppStore } from "@/shared/store/store";

type StoreProviderProps = {
  children: ReactNode;
};

const StoreProvider: FC<StoreProviderProps> = ({ children }) => {
  const storeRef = useRef<AppStore>(undefined);
  if (!storeRef.current) {
    storeRef.current = makeStore();
  }

  return <Provider store={storeRef.current}>{children}</Provider>;
};

export default StoreProvider;
