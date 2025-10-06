import { FC } from "react";

import styles from "./Alert.module.scss";
import { SuccessIcon } from "@/shared/assets/icons/SuccessIcon";
import { ErrorIcon } from "@/shared/assets/icons/ErrorIcon";
import { CloseIcon } from "@/shared/assets/icons/CloseIcon";

type AlertProps = {
  text: string;
  isSuccess: boolean;
  onClick: () => void;
};

export const Alert: FC<AlertProps> = ({ text, isSuccess, onClick }) => (
  <div className={styles.alert}>
    <div className={styles.alert__icon}>
      {isSuccess ? <SuccessIcon /> : <ErrorIcon />}
    </div>
    <p className={styles.alert__text}>{text}</p>
    <button className={styles.alert__btn} onClick={onClick}>
      <CloseIcon />
    </button>
  </div>
);
