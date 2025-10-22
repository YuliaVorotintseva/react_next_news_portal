import { FC } from "react";

import { IconButtonComponent } from "../..";
import { BackIcon } from "@/shared/assets/icons/BackIcon";

import styles from "./BackButton.module.scss";

type BackButtonProps = {
  onClick: () => void;
};

export const BackButton: FC<BackButtonProps> = ({ onClick }) => (
  <IconButtonComponent
    size="large"
    icon={<BackIcon />}
    className={styles.btn}
    onClick={onClick}
  />
);
