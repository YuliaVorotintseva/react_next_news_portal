import { FC } from "react";
import { useRouter } from "next/navigation";

import { ROUTES } from "@/shared/config/routes";
import { LocalStorageService } from "@/shared/services/LocalStorageService";

import styles from "./Options.module.scss";
import { UserIcon } from "@/shared/assets/icons/UserIcon";
import { LogoutIcon } from "@/shared/assets/icons/LogoutIcon";

export const Options: FC = () => {
  const router = useRouter();

  const handleOnClickToProfile = () => router.replace(ROUTES.ME);

  const handleOnClickLogout = () => {
    LocalStorageService.deleteAccessToken();
    LocalStorageService.deleteRefreshToken();
    LocalStorageService.deleteUsername();
    router.replace(ROUTES.SIGN_IN);
  };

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
