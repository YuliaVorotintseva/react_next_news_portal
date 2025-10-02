import { FC, ReactNode } from "react";

import "./globals.scss";
import { LogoIcon } from "@/shared/assets/icons/LogoIcon";
import { UserInfo } from "./(user-info)/UserInfo";

type PrivateLayoutProps = {
  children: ReactNode;
};

export const PrivateLayout: FC<PrivateLayoutProps> = ({ children }) => (
  <>
    <div className="info">
      <LogoIcon />
      <UserInfo />
    </div>
    <div className="container">{children}</div>
  </>
);

export default PrivateLayout;
