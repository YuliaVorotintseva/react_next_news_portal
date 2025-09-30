"use client";

import { FC, useState } from "react";
import { useRouter } from "next/navigation";
import { Controller, FormProvider, useForm } from "react-hook-form";

import { ROUTES } from "@/shared/config/routes";
import { LocalStorageService } from "@/shared/services/LocalStorageService";
import { useSignInMutation } from "@/shared/store/api/AuthAPI";
import { RequestData } from "@/shared/types/types";

import styles from "./Form.module.scss";
import { BaseInput } from "../../../../packages/ui-kit/src/components/inputs/base-input/base-input";
import Button from "../../../../packages/ui-kit/src/components/buttons/button/button";
import Link from "../../../../packages/ui-kit/src/components/link/link";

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

  const onSubmit = async (input: RequestData) => {
    try {
      setSignInError(null);

      const { data } = await signIn(input);
      if (!data) {
        throw new Error("Авторизация не выполнена");
      }

      LocalStorageService.setAccessToken(data?.accessToken);
      LocalStorageService.setRefreshToken(data?.refreshToken);

      router.push(ROUTES.NEWS);
    } catch (error: unknown) {
      console.log(error);
      setSignInError("Неправильный логин или пароль");
    }
  };

  return (
    <div className={styles.auth}>
      <FormProvider {...methods}>
        <form className={styles.auth__form} onSubmit={handleSubmit(onSubmit)}>
          <h3 className={styles.form__title}>Вход</h3>
          <div className={styles.form__inputs}>
            <Controller
              name="username"
              control={control}
              rules={{ required: "Это поле должно быть заполнено" }}
              render={({ field }) => (
                <BaseInput
                  label="Логин"
                  placeholder="Введите логин"
                  {...field}
                />
              )}
            />
            <Controller
              name="password"
              control={control}
              rules={{
                required: "Это поле должно быть заполнено",
                validate: (value) => {
                  if (!value || value.trim() === "") {
                    return true;
                  }

                  if (value.length < 8) {
                    return "Пароль должен содержать минимум 8 символов";
                  }

                  if (!/[A-Z]/.test(value)) {
                    return "Пароль должен содержать заглавную букву";
                  }

                  if (!/[0-9]/.test(value)) {
                    return "Пароль должен содержать цифру";
                  }

                  if (!/[~!?@#$%^&*\-(){}><|"'.,:;]/.test(value)) {
                    return "Пароль должен содержать минимум один из следующих символов: ~!?@#$%^&*_-+()[]{}></|\"'.,:;";
                  }
                },
              }}
              render={({ field }) => (
                <BaseInput
                  {...field}
                  type="password"
                  label="Пароль"
                  placeholder="Введите пароль"
                />
              )}
            />
          </div>
          <Link
            text="Создать аккаунт"
            href={ROUTES.SIGN_UP}
            className={styles.link__to_signup}
          />
          {signInError && <span>{signInError}</span>}
          <Button type="submit" text="Войти" className={styles.form__btn} />
        </form>
      </FormProvider>
    </div>
  );
};

export default SignInForm;
