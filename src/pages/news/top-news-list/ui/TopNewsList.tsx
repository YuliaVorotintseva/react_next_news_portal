import { FC } from "react";
import dynamic from "next/dynamic";

import { SkeletonComponent } from "@/shared/ui";

const DynamicTopNewsContent = dynamic(() => import("./TopNewsContent"), {
  loading: (loadingProps) => {
    if (loadingProps?.error) {
      return null;
    }

    return (
      <SkeletonComponent
        variant="square"
        style={{ width: "30vw", height: "80vh" }}
      />
    );
  },
});

export const TopNewsList: FC = () => (
  <div>
    <DynamicTopNewsContent />
  </div>
);
