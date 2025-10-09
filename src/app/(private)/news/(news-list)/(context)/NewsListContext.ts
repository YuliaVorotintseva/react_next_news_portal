"use client";

import { createContext } from "react";

import { type NewsListContextType } from "@/shared/types/types";

export const NewsListContext = createContext<NewsListContextType | undefined>(
  undefined,
);
