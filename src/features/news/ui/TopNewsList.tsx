import { FC, Suspense } from "react";
import dynamic from "next/dynamic";

import { SkeletonComponent } from "@/shared/ui";

const LazyTopNewsContent = dynamic(() => import("./TopNewsContent"));

export const TopNewsList: FC = () => (
  <div>
    <Suspense fallback={<SkeletonComponent variant="square" />}>
      <LazyTopNewsContent />
    </Suspense>
  </div>
);
