import { FC } from "react";

import styles from "./Tabs.module.scss";

type TabItem = {
  content: string;
};

export type TabsProps = {
  tabIndex: number;
  tabs: TabItem[];
  onChange: () => void;
};

export const Tabs: FC<TabsProps> = ({ tabIndex, tabs, onChange }) => (
  <div className={styles.tabs__btns}>
    {tabs.map((tab, index) => (
      <button
        key={index}
        className={
          index === tabIndex
            ? `${styles.tabs__btn} ${styles.active}`
            : styles.tabs__btn
        }
        onClick={onChange}
        disabled={index === tabIndex}
      >
        {tab.content}
      </button>
    ))}
  </div>
);
