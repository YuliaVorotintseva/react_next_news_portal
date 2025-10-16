"use client";

import { useNewsList } from "@/shared/libs/NewsListContext/useNewsList";
import { Tabs } from "@/shared/ui/tabs/Tabs";

export const NewsListTabs = () => {
  const { forLastWeek, setForLastWeek } = useNewsList();

  return (
    <div className="tabs">
      <Tabs
        tabIndex={forLastWeek ? 1 : 0}
        tabs={[{ content: "Эта неделя" }, { content: "Прошлая неделя" }]}
        onChange={() => setForLastWeek(!forLastWeek)}
      />
    </div>
  );
};
