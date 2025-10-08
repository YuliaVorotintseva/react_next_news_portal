"use client";

import { FC } from "react";

import { SkeletonComponent } from "@/shared/ui/loaders/SkeletonComponent/SkeletonComponent";

const Loading: FC = () => (
  <SkeletonComponent
    variant="square"
    style={{ width: "100vw", height: "100vh" }}
  />
);

export default Loading;
