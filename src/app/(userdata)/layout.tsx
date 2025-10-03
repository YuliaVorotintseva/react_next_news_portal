import { FC, ReactNode } from "react";

import { LogoIcon } from "@/shared/assets/icons/LogoIcon";

import "./globals.scss";

type UserDataLayoutProps = {
  children: ReactNode;
};

const UserDataLayout: FC<UserDataLayoutProps> = ({ children }) => (
  <div className="wrapper">
    <div className="logo">
      <LogoIcon size="large" />
    </div>
    <div className="content">{children}</div>
  </div>
);

export default UserDataLayout;
