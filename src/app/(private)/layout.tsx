"use client";

import { FC, ReactNode } from "react";
import Link from "next/link";

import { LogoIcon } from "@/shared/assets/icons/LogoIcon";
import { UserInfo } from "./(user-info)/UserInfo";
import { ROUTES } from "@/shared/config/routes";

import "./globals.scss";

type PrivateLayoutProps = {
  children: ReactNode;
};

const PrivateLayout: FC<PrivateLayoutProps> = ({ children }) => (
  <div className="content">
    <div className="info">
      <Link href={ROUTES.NEWS}>
        <LogoIcon size="small" />
      </Link>
      <UserInfo />
    </div>
    <div className="container__private">{children}</div>
  </div>
);

export default PrivateLayout;
