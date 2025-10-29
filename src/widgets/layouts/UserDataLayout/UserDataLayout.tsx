import { FC, ReactNode } from "react";

import { LogoIcon } from "@/shared/assets/icons/LogoIcon";

import styles from "./UserDataLayout.module.scss";

type UserDataLayoutProps = {
  children: ReactNode;
};

export const UserDataLayout: FC<UserDataLayoutProps> = ({ children }) => (
  <div className={styles.wrapper}>
    <div className={styles.logo}>
      <LogoIcon size="large" />
    </div>
    <div className={styles.content}>{children}</div>
  </div>
);
