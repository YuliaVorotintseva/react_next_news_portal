"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";

import { ROUTES } from "@/shared/config/routes";
import {
  LocalStorageService,
  LocalStorageServiceKeys,
} from "@/shared/services/LocalStorageService";

const Home = () => {
  const router = useRouter();

  useEffect(() => {
    const accessToken = LocalStorageService.get(
      LocalStorageServiceKeys.ACCESS_TOKEN,
    );
    if (accessToken) {
      router.push(ROUTES.NEWS);
    } else {
      router.push(ROUTES.SIGN_IN);
    }
  }, [router]);

  return <></>;
};

export default Home;
