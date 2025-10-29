"use client";

import { useNewsList } from "@/shared/libs/NewsListContext/useNewsList";
import {
  TabsListComponent,
  TabsRootComponent,
  TabsTriggerComponent,
} from "@/shared/ui";

import styles from "./NewsListTabs.module.scss";

const TabsValues = {
  lastWeek: "last-week",
  thisWeek: "this-week",
};

export const NewsListTabs = () => {
  const { forLastWeek, setForLastWeek } = useNewsList();

  return (
    <TabsRootComponent
      value={forLastWeek ? TabsValues.lastWeek : TabsValues.thisWeek}
      onValueChange={(value: string) =>
        setForLastWeek(value === TabsValues.lastWeek)
      }
    >
      <TabsListComponent className={styles["tabs-list"]}>
        <TabsTriggerComponent
          value={TabsValues.thisWeek}
          className={styles["tabs-trigger"]}
        >
          Эта неделя
        </TabsTriggerComponent>
        <TabsTriggerComponent
          value={TabsValues.lastWeek}
          className={styles["tabs-trigger"]}
        >
          Прошлая неделя
        </TabsTriggerComponent>
      </TabsListComponent>
    </TabsRootComponent>
  );
};
