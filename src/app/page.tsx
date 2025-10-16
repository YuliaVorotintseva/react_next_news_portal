"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";

import { ENDPOINTS } from "@/shared/config/endpoints";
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
      router.push(`${ROUTES.AUTH}${ENDPOINTS.SIGN_IN}`);
    }
  }, [router]);

  return <></>;
};

export default Home;
