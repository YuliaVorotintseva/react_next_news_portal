import { useState } from "react";
import { useForm } from "react-hook-form";
import { useRouter } from "next/navigation";

import { ROUTES } from "@/shared/config/routes";
import { useSignUpMutation } from "@/shared/store/api/AuthAPI";
import { SignUpRequestDTO } from "@/shared/types/api/generated";
import {
  CookieService,
  CookieServiceKeys,
} from "@/shared/services/CookiesService";
import {
  defaultSignUpValues,
  SignUpFormData,
  SignUpFormResolver,
} from "../lib/form-resolver";

export const useSignUpActions = () => {
  const router = useRouter();
  const [signUpError, setSignUpError] = useState<string | null>(null);
  const [signUp] = useSignUpMutation();
  const methods = useForm<SignUpFormData>({
    defaultValues: defaultSignUpValues,
    resolver: SignUpFormResolver,
    mode: "onBlur",
  });

  const onSubmit = async (input: SignUpRequestDTO & { confirm: string }) => {
    try {
      setSignUpError(null);

      const { data } = await signUp(input);
      if (!data) {
        throw new Error("Регистрация не выполнена");
      }

      CookieService.set(CookieServiceKeys.ACCESS_TOKEN, data.accessToken);
      CookieService.set(CookieServiceKeys.REFRESH_TOKEN, data.refreshToken);

      router.replace(ROUTES.NEWS);
    } catch (error: unknown) {
      console.log(error);
      setSignUpError("Пароли не совпадают");
    }
  };

  return { methods, onSubmit, signUpError };
};
