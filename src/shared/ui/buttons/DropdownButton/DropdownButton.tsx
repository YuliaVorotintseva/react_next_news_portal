"use client";

import { FC, useState } from "react";

import { UpIcon } from "@/shared/assets/icons/UpIcon";
import { DownIcon } from "@/shared/assets/icons/DownIcon";

import styles from "./DropdownButton.module.scss";

type DropdownButtonProps = {
  onSwitchProps: () => void;
};

export const DropdownButton: FC<DropdownButtonProps> = ({ onSwitchProps }) => {
  const [isShowDetails, setIsShowDetails] = useState(false);

  const handleOnClick = () => {
    setIsShowDetails(!isShowDetails);
    onSwitchProps();
  };

  return (
    <button onClick={handleOnClick} className={styles.icon__btn}>
      {isShowDetails ? <UpIcon /> : <DownIcon />}
    </button>
  );
};
