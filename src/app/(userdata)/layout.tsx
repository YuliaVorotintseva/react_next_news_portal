import { FC, ReactNode } from "react";

import { UserDataLayout } from "@/widgets/layouts/UserDataLayout/UserDataLayout";

type LayoutProps = { children: ReactNode };

const UserDataCommonLayout: FC<LayoutProps> = ({ children }) => (
  <UserDataLayout>{children}</UserDataLayout>
);

export default UserDataCommonLayout;
