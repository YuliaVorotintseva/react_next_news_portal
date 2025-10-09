"use client";

import { FC, lazy, ReactNode, Suspense } from "react";

import { SkeletonComponent } from "@/shared/ui/loaders/SkeletonComponent/SkeletonComponent";
import { NewsListProvider } from "./(context)/NewsListContextProvider";
import { useNewsList } from "./(context)/useNewsList";
import { Tabs } from "@/shared/ui/tabs/Tabs";

import "./globals.scss";

const LazyTopNewsList = lazy(
  () => import("../../../../features/news/ui/TopNewsList"),
);

type NewsListLayoutProps = {
  children: ReactNode;
};

const NewsListTabs = () => {
  const { forLastWeek, setForLastWeek } = useNewsList();

  return (
    <div className="tabs">
      <Tabs
        index={forLastWeek ? 1 : 0}
        tabs={[{ content: "Эта неделя" }, { content: "Прошлая неделя" }]}
        onChange={() => setForLastWeek(!forLastWeek)}
      />
    </div>
  );
};

const NewsListLayout: FC<NewsListLayoutProps> = ({ children }) => (
  <NewsListProvider>
    <div className="wrapper__news_list">
      <NewsListTabs />
      <div className="container__news_list">
        {children}
        <Suspense fallback={<SkeletonComponent variant="square" />}>
          <LazyTopNewsList />
        </Suspense>
      </div>
    </div>
  </NewsListProvider>
);

export default NewsListLayout;
