"use client";

import { FC } from "react";

import { Skeleton } from "components/skeleton/skeleton";

const Loading: FC = () => (
  <Skeleton variant="square" style={{ width: "100vw", height: "100vh" }} />
);

export default Loading;
