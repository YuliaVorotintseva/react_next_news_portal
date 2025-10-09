"use client";

import { useNewsList } from "./(context)/useNewsList";
import { Tabs } from "@/shared/ui/tabs/Tabs";

export const NewsListTabs = () => {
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
