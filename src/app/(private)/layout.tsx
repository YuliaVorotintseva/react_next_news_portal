import { FC, ReactNode } from "react";

import { LogoIcon } from "@/shared/assets/icons/LogoIcon";
import { UserInfo } from "./(user-info)/UserInfo";

import "./globals.scss";

type PrivateLayoutProps = {
  children: ReactNode;
};

const PrivateLayout: FC<PrivateLayoutProps> = ({ children }) => (
  <div className="content">
    <div className="info">
      <LogoIcon size="small" />
      <UserInfo />
    </div>
    <div className="container__private">{children}</div>
  </div>
);

export default PrivateLayout;
