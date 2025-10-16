"use client";

import { createContext } from "react";

interface NewsListContextType {
  forLastWeek: boolean;
  setForLastWeek: (value: boolean) => void;
}

export const NewsListContext = createContext<NewsListContextType | undefined>(
  undefined,
);
