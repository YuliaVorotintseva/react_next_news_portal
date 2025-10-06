"use client";

import { FC, useState } from "react";
import { useRouter } from "next/navigation";
import { FormProvider, useForm } from "react-hook-form";

import { ROUTES } from "@/shared/config/routes";
import {
  LocalStorageService,
  LocalStorageServiceKeys,
} from "@/shared/services/LocalStorageService";
import { SignInRequestDTO } from "@/shared/types/src";
import { useSignInMutation } from "@/shared/store/api/AuthAPI";
import { BaseInputController } from "@/shared/ui/controllers/BaseInputController/BaseInputController";
import { PasswordInputController } from "@/shared/ui/controllers/PasswordInputController/PasswordInputController";
import Button from "../../../../packages/ui-kit/src/components/buttons/button/button";
import Link from "../../../../packages/ui-kit/src/components/link/link";

import styles from "./Form.module.scss";

type SignInFormData = {
  username: string;
  password: string;
};

const SignInForm: FC = () => {
  const [signInError, setSignInError] = useState<string | null>(null);
  const router = useRouter();
  const [signIn] = useSignInMutation();
  const methods = useForm<SignInFormData>({
    defaultValues: {
      username: "",
      password: "",
    },
    mode: "onBlur",
  });
  const { control, handleSubmit } = methods;

  const onSubmit = async (input: SignInRequestDTO) => {
    try {
      setSignInError(null);

      const { data } = await signIn(input);
      if (!data) {
        throw new Error("Авторизация не выполнена");
      }

      LocalStorageService.set(LocalStorageServiceKeys.USERNAME, input.username);
      LocalStorageService.set(
        LocalStorageServiceKeys.ACCESS_TOKEN,
        data?.accessToken,
      );
      LocalStorageService.set(
        LocalStorageServiceKeys.REFRESH_TOKEN,
        data?.refreshToken,
      );

      router.replace(ROUTES.NEWS);
    } catch (error: unknown) {
      console.log(error);
      setSignInError("Неправильный логин или пароль");
    }
  };

  return (
    <div className={styles.auth}>
      <FormProvider {...methods}>
        <form className={styles.auth__form} onSubmit={handleSubmit(onSubmit)}>
          <h1 className={styles.form__title}>Вход</h1>
          <div className={styles.form__inputs}>
            <BaseInputController
              name="username"
              control={control}
              label="Логин"
              placeholder="Введите логин"
            />
            <PasswordInputController
              name="password"
              control={control}
              label="Пароль"
              placeholder="Введите пароль"
            />
          </div>
          <div className={styles.link__container}>
            <Link
              text="Создать аккаунт"
              href={ROUTES.SIGN_UP}
              className={styles.link__to_signup}
            />
          </div>
          {signInError && <span>{signInError}</span>}
          <Button
            type="submit"
            size="large"
            text="Войти"
            className={styles.form__btn}
          />
        </form>
      </FormProvider>
    </div>
  );
};

export default SignInForm;
