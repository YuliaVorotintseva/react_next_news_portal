"use client";

import { FC, useState } from "react";
import { useRouter } from "next/navigation";
import { Controller, FormProvider, useForm } from "react-hook-form";

import { ROUTES } from "@/shared/config/routes";
import {
  LocalStorageService,
  LocalStorageServiceKeys,
} from "@/shared/services/LocalStorageService";
import { useSignInMutation } from "@/shared/store/api/AuthAPI";
import { BaseInput } from "components/inputs/base-input/base-input";
import { InputPassword } from "components/inputs/input-password/input-password";
import Button from "../../../../packages/ui-kit/src/components/buttons/button/button";
import Link from "../../../../packages/ui-kit/src/components/link/link";
import {
  defaultSignInValues,
  ProfileFormData,
  ProfileFormResolver,
} from "./form-resolver";
import { SignInRequestDTO } from "@/shared/types/api/generated";

import styles from "./Form.module.scss";

const SignInForm: FC = () => {
  const [signInError, setSignInError] = useState<string | null>(null);
  const router = useRouter();
  const [signIn] = useSignInMutation();
  const methods = useForm<ProfileFormData>({
    defaultValues: defaultSignInValues,
    resolver: ProfileFormResolver,
    mode: "onBlur",
  });
  const {
    control,
    handleSubmit,
    formState: { errors },
  } = methods;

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
            <Controller
              name="username"
              control={control}
              render={({ field }) => (
                <div>
                  <BaseInput
                    {...field}
                    label={"Логин"}
                    placeholder={"Введите логин"}
                  />
                  {errors.username && (
                    <span className={styles.error__special}>
                      {errors.username.message}
                    </span>
                  )}
                </div>
              )}
            />
            <Controller
              name="password"
              control={control}
              render={({ field }) => (
                <>
                  <InputPassword
                    {...field}
                    label={"Пароль"}
                    placeholder={"Введите пароль"}
                    contentLeft={<></>}
                  />
                  {errors.password && (
                    <span className={styles.error__special}>
                      {errors.password.message}
                    </span>
                  )}
                </>
              )}
            />
          </div>
          <div className={styles.link__container}>
            <Link
              text="Создать аккаунт"
              href={ROUTES.SIGN_UP}
              className={styles.link__to_signup}
            />
          </div>
          {signInError && <span className={styles.error}>{signInError}</span>}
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
