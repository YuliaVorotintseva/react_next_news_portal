"use client";

import { FC, useState } from "react";

import { DropdownButton } from "@/shared/ui/buttons/DropdownButton/DropdownButton";
import { useGetMeQuery } from "@/shared/store/api/UsersAPI";
import { UserOptions } from "../../UserOptions/ui/UserOptions";

import styles from "./UserInfo.module.scss";

export const UserInfo: FC = () => {
  const [isShowOptions, setIsShowOptions] = useState(false);
  const stored = useGetMeQuery();

  return (
    <div className={styles.wrapper}>
      <div className={styles.info}>
        <span>{(stored.data && stored.data.username) ?? "unknown"}</span>
        <DropdownButton
          onSwitchProps={() => setIsShowOptions(!isShowOptions)}
          isShowDetails={isShowOptions}
        />
      </div>
      {isShowOptions && <UserOptions />}
    </div>
  );
};
