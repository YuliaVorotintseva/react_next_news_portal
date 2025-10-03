import { FC, useState } from "react";

import styles from "./Tabs.module.scss";

type TabItem = {
  content: string;
};

export type TabsProps = {
  index: number;
  tabs: TabItem[];
  onChange: (index: number) => void;
};

export const Tabs: FC<TabsProps> = ({ index, tabs, onChange }) => {
  const [tabIndex, setTabIndex] = useState(index);

  const onClick = (index: number) => {
    setTabIndex(index);
    onChange(index);
  };

  return (
    <div className={styles.tabs__btns}>
      {tabs.map((tab, index) => (
        <button
          key={index}
          className={
            index === tabIndex
              ? `${styles.tabs__btn} ${styles.active}`
              : styles.tabs__btn
          }
          onClick={() => onClick(index)}
          disabled={index === tabIndex}
        >
          {tab.content}
        </button>
      ))}
    </div>
  );
};
