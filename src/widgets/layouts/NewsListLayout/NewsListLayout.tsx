import { FC, ReactNode } from "react";

import { TopNewsList } from "@/features/news/ui/TopNewsList";
import { NewsListTabs } from "@/features/news/ui/NewsListTabs";
import { NewsListProvider } from "@/shared/libs/NewsListContext/NewsListProvider";

import styles from "./NewsListLayout.module.scss";

type NewsListLayoutProps = {
  children: ReactNode;
};

export const NewsListLayout: FC<NewsListLayoutProps> = ({ children }) => (
  <NewsListProvider>
    <div className={styles.wrapper__news_list}>
      <div className={styles.tabs}>
        <NewsListTabs />
      </div>
      <div className={styles.container__news_list}>
        {children}
        <TopNewsList />
      </div>
    </div>
  </NewsListProvider>
);
