import { FC, ReactNode } from "react";

import { PrivateLayout } from "@/widgets/layouts/PrivateLayout/PrivateLayout";

type LayoutProps = { children: ReactNode };

const PrivateCommonLayout: FC<LayoutProps> = ({ children }) => (
  <PrivateLayout>{children}</PrivateLayout>
);

export default PrivateCommonLayout;
