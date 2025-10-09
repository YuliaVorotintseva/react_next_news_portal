"use client";

import { FC, lazy, Suspense } from "react";

import { SkeletonComponent } from "@/shared/ui/loaders/SkeletonComponent/SkeletonComponent";

const LazyTopNewsContent = lazy(() => import("./TopNewsContent"));

export const TopNewsList: FC = () => (
  <div>
    <Suspense fallback={<SkeletonComponent />}>
      <LazyTopNewsContent />
    </Suspense>
  </div>
);
