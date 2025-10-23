import { useState } from "react";
import { useForm } from "react-hook-form";
import { useRouter } from "next/navigation";

import { ROUTES } from "@/shared/config/routes";
import { useSignInMutation } from "@/shared/store/api/AuthAPI";
import { SignInRequestDTO } from "@/shared/types/api/generated";
import {
  CookieService,
  CookieServiceKeys,
} from "@/shared/services/CookiesService";
import {
  defaultSignInValues,
  SignInFormData,
  SignInFormResolver,
} from "../lib/form-resolver";

export const useSignInActions = () => {
  const [signInError, setSignInError] = useState<string | null>(null);
  const router = useRouter();
  const [signIn] = useSignInMutation();
  const methods = useForm<SignInFormData>({
    defaultValues: defaultSignInValues,
    resolver: SignInFormResolver,
    mode: "onBlur",
  });

  const onSubmit = async (input: SignInRequestDTO) => {
    try {
      setSignInError(null);

      const { data } = await signIn(input);
      if (!data) {
        throw new Error("Авторизация не выполнена");
      }

      CookieService.set(CookieServiceKeys.ACCESS_TOKEN, data.accessToken);
      CookieService.set(CookieServiceKeys.REFRESH_TOKEN, data.refreshToken);

      router.replace(ROUTES.NEWS);
    } catch (error: unknown) {
      console.log(error);
      setSignInError("Неправильный логин или пароль");
    }
  };

  return { onSubmit, methods, signInError };
};
