"use client";

import { useNewsList } from "@/shared/libs/NewsListContext/useNewsList";
import {
  TabsListComponent,
  TabsRootComponent,
  TabsTriggerComponent,
} from "@/shared/ui";

import styles from "./NewsListTabs.module.scss";

export const NewsListTabs = () => {
  const { forLastWeek, setForLastWeek } = useNewsList();

  return (
    <TabsRootComponent
      value={forLastWeek ? "last-week" : "this-week"}
      onValueChange={(value: string) => setForLastWeek(value === "last-week")}
    >
      <TabsListComponent className={styles["tabs-list"]}>
        <TabsTriggerComponent
          value="this-week"
          className={styles["tabs-trigger"]}
        >
          Эта неделя
        </TabsTriggerComponent>
        <TabsTriggerComponent
          value="last-week"
          className={styles["tabs-trigger"]}
        >
          Прошлая неделя
        </TabsTriggerComponent>
      </TabsListComponent>
    </TabsRootComponent>
  );
};
