"use client";

import { FC, useEffect, useState } from "react";

import {
  LocalStorageService,
  LocalStorageServiceKeys,
} from "@/shared/services/LocalStorageService";
import { DropdownButton } from "@/shared/ui/buttons/DropdownButton/DropdownButton";
import { Options } from "./(options)/Options";

import styles from "./UserInfo.module.scss";

export const UserInfo: FC = () => {
  const [isShowOptions, setIsShowOptions] = useState(false);
  const [username, setUsername] = useState<string | null>(null);

  useEffect(() => {
    const stored = LocalStorageService.get(LocalStorageServiceKeys.USERNAME);
    setUsername(stored);
  }, []);

  if (!username) {
    setUsername("unknown");
  }

  return (
    <div className={styles.wrapper}>
      <div className={styles.info}>
        <span>{username}</span>
        <DropdownButton
          onSwitchProps={() => setIsShowOptions(!isShowOptions)}
        />
      </div>
      {isShowOptions && <Options />}
    </div>
  );
};
