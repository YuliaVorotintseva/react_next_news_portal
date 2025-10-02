import { FC } from "react";

import { BackIcon } from "@/shared/assets/icons/BackIcon";
import IconButton from "components/buttons/icon-button/icon-button";

import styles from "./BackButton.module.scss";

type BackButtonProps = {
  onClick: () => void;
};

export const BackButton: FC<BackButtonProps> = ({ onClick }) => (
  <IconButton
    size="large"
    icon={<BackIcon />}
    className={styles.btn}
    onClick={onClick}
  />
);
