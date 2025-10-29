import { useRouter } from "next/navigation";

import { ENDPOINTS } from "@/shared/config/endpoints";
import { ROUTES } from "@/shared/config/routes";
import {
  CookieService,
  CookieServiceKeys,
} from "@/shared/services/CookiesService";

export const useHandleMethods = () => {
  const router = useRouter();

  const handleOnClickLogout = () => {
    CookieService.remove(CookieServiceKeys.ACCESS_TOKEN);
    CookieService.remove(CookieServiceKeys.REFRESH_TOKEN);
    router.replace(`${ROUTES.AUTH}${ENDPOINTS.SIGN_IN}`);
  };

  const handleOnClickToProfile = () =>
    router.replace(`${ROUTES.USERS}${ENDPOINTS.ME}`);

  return { handleOnClickLogout, handleOnClickToProfile };
};
