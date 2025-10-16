"use client";

import { ReactNode, useState } from "react";

import { NewsListContext } from "./NewsListContext";

export const NewsListProvider = ({ children }: { children: ReactNode }) => {
  const [forLastWeek, setForLastWeek] = useState(false);

  return (
    <NewsListContext.Provider value={{ forLastWeek, setForLastWeek }}>
      {children}
    </NewsListContext.Provider>
  );
};
