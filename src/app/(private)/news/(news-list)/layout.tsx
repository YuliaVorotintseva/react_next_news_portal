"use client";

import { FC, ReactNode } from "react";

import { NewsListTabs } from "./NewsListTabs";
import { TopNewsList } from "@/features/news/ui/TopNewsList";
import { NewsListProvider } from "./(context)/NewsListContextProvider";

import "./globals.scss";

type NewsListLayoutProps = {
  children: ReactNode;
};

const NewsListLayout: FC<NewsListLayoutProps> = ({ children }) => (
  <NewsListProvider>
    <div className="wrapper__news_list">
      <NewsListTabs />
      <div className="container__news_list">
        {children}
        <TopNewsList />
      </div>
    </div>
  </NewsListProvider>
);

export default NewsListLayout;
