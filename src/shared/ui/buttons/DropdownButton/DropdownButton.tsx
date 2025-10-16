import { FC } from "react";

import { UpIcon } from "@/shared/assets/icons/UpIcon";
import { DownIcon } from "@/shared/assets/icons/DownIcon";

import styles from "./DropdownButton.module.scss";

type DropdownButtonProps = {
  onSwitchProps: () => void;
  isShowDetails: boolean;
};

export const DropdownButton: FC<DropdownButtonProps> = ({
  onSwitchProps,
  isShowDetails,
}) => (
  <button onClick={onSwitchProps} className={styles.icon__btn}>
    {isShowDetails ? <UpIcon /> : <DownIcon />}
  </button>
);
