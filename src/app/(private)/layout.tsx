import { FC, ReactNode } from "react";

import "./globals.scss";
import { LogoIcon } from "@/shared/assets/icons/LogoIcon";
import { UserInfo } from "./(user-info)/UserInfo";

type PrivateLayoutProps = {
  children: ReactNode;
};

const PrivateLayout: FC<PrivateLayoutProps> = ({ children }) => (
  <>
    <div className="info">
      <LogoIcon />
      <UserInfo />
    </div>
    <div className="container__private">{children}</div>
  </>
);

export default PrivateLayout;
