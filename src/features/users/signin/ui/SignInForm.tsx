"use client";

import { FC } from "react";
import { Controller, FormProvider } from "react-hook-form";

import { ROUTES } from "@/shared/config/routes";
import { ENDPOINTS } from "@/shared/config/endpoints";
import { useSignInActions } from "../model/useSignInActions";
import {
  ButtonComponent,
  InputDefaultComponent,
  InputPasswordComponent,
  LinkComponent,
} from "@/shared/ui";

import styles from "../../styles/Form.module.scss";

export const SignInForm: FC = () => {
  const { methods, onSubmit, signInError } = useSignInActions();
  const {
    control,
    handleSubmit,
    formState: { errors },
  } = methods;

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
                  <InputDefaultComponent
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
                  <InputPasswordComponent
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
            <LinkComponent
              text="Создать аккаунт"
              href={`${ROUTES.AUTH}${ENDPOINTS.SIGN_UP}`}
              className={styles.link__to_signup}
            />
          </div>
          {signInError && <span className={styles.error}>{signInError}</span>}
          <ButtonComponent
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
