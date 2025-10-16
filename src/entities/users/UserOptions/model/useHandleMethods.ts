import { useRouter } from "next/navigation";

import { ENDPOINTS } from "@/shared/config/endpoints";
import { ROUTES } from "@/shared/config/routes";
import {
  LocalStorageService,
  LocalStorageServiceKeys,
} from "@/shared/services/LocalStorageService";

export const useHandleMethods = () => {
  const router = useRouter();

  const handleOnClickLogout = () => {
    LocalStorageService.remove(LocalStorageServiceKeys.ACCESS_TOKEN);
    LocalStorageService.remove(LocalStorageServiceKeys.REFRESH_TOKEN);
    router.replace(`${ROUTES.AUTH}${ENDPOINTS.SIGN_IN}`);
  };

  const handleOnClickToProfile = () =>
    router.replace(`${ROUTES.USERS}${ENDPOINTS.ME}`);

  return { handleOnClickLogout, handleOnClickToProfile };
};
