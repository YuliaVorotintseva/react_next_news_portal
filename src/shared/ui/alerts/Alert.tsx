import { FC } from "react";

import styles from "./Alert.module.scss";
import { SuccessIcon } from "@/shared/assets/icons/SuccessIcon";
import { ErrorIcon } from "@/shared/assets/icons/ErrorIcon";

type AlertProps = {
  text: string;
  isSuccess: boolean;
};

export const Alert: FC<AlertProps> = ({ text, isSuccess }) => (
  <div className={styles.alert}>
    <div className={styles.alert__icon}>
      {isSuccess ? <SuccessIcon /> : <ErrorIcon />}
    </div>
    <p className={styles.alert__text}>{text}</p>
  </div>
);
