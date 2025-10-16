import { FC } from "react";

import { LogoutIcon } from "@/shared/assets/icons/LogoutIcon";
import { useHandleMethods } from "../model/useHandleMethods";
import { UserIcon } from "@/shared/assets/icons/UserIcon";

import styles from "./UserOptions.module.scss";

export const UserOptions: FC = () => {
  const { handleOnClickToProfile, handleOnClickLogout } = useHandleMethods();

  return (
    <div className={styles.wrapper}>
      <button className={styles.btn} onClick={handleOnClickToProfile}>
        <UserIcon />
        Личные данные
      </button>
      <button className={styles.btn} onClick={handleOnClickLogout}>
        <LogoutIcon />
        Выйти
      </button>
    </div>
  );
};
