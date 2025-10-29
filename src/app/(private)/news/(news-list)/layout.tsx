import { FC, ReactNode } from "react";

import { NewsListLayout } from "@/widgets/layouts/NewsListLayout/NewsListLayout";

type LayoutProps = { children: ReactNode };

const NewsListCommonLayout: FC<LayoutProps> = ({ children }) => (
  <NewsListLayout>{children}</NewsListLayout>
);

export default NewsListCommonLayout;
