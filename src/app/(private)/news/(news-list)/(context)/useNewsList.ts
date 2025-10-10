"use client";

import { useContext } from "react";

import { NewsListContext } from "./NewsListContext";

export const useNewsList = () => {
  const context = useContext(NewsListContext);

  if (!context) {
    throw new Error("useNewsList must be used within NewsListProvider");
  }

  return context;
};
