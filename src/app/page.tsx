"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { ROUTES } from "@/shared/config/routes";
import Spinner from "components/spinner/spinner";

import { LocalStorageService } from "@/shared/services/LocalStorageService";

const Home = () => {
  const router = useRouter();

  useEffect(() => {
    const accessToken = LocalStorageService.getAccessToken();
    if (accessToken) {
      router.push(ROUTES.NEWS);
    } else {
      router.push(ROUTES.SIGN_IN);
    }
  }, [router]);

  return <Spinner />;
};

export default Home;
