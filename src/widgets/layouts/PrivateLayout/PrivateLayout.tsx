import { FC, ReactNode } from "react";
import Link from "next/link";

import { LogoIcon } from "@/shared/assets/icons/LogoIcon";
import { UserInfo } from "../../../entities/users/UserInfo/ui/UserInfo";
import { ROUTES } from "@/shared/config/routes";

import styles from "./PrivateLayout.module.scss";

type PrivateLayoutProps = {
  children: ReactNode;
};

export const PrivateLayout: FC<PrivateLayoutProps> = ({ children }) => (
  <div className={styles.content}>
    <div className={styles.info}>
      <Link href={ROUTES.NEWS}>
        <LogoIcon size="small" />
      </Link>
      <UserInfo />
    </div>
    <div className={styles.container__private}>{children}</div>
  </div>
);
