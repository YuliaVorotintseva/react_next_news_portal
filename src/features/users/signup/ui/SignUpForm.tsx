"use client";

import { FC } from "react";
import { useRouter } from "next/navigation";
import { Controller, FormProvider } from "react-hook-form";

import {
  ButtonComponent,
  InputDefaultComponent,
  InputPasswordComponent,
} from "@/shared/ui";
import { ROUTES } from "@/shared/config/routes";
import { ENDPOINTS } from "@/shared/config/endpoints";
import { useSignUpActions } from "../model/useSignUpActions";
import { BackButton } from "@/shared/ui/buttons/BackButton/BackButton";

import styles from "../../styles/Form.module.scss";

export const SignUpForm: FC = () => {
  const router = useRouter();
  const { methods, onSubmit, signUpError } = useSignUpActions();
  const { control, handleSubmit } = methods;

  return (
    <div className={styles.auth}>
      <div className={styles.auth__wrapper}>
        <BackButton
          onClick={() => router.replace(`${ROUTES.AUTH}${ENDPOINTS.SIGN_IN}`)}
        />
        <FormProvider {...methods}>
          <form className={styles.auth__form} onSubmit={handleSubmit(onSubmit)}>
            <h1 className={styles.form__title}>Создать аккаунт</h1>
            <div className={styles.form__inputs}>
              <Controller
                name="username"
                control={control}
                render={({ field, fieldState: { error } }) => (
                  <InputDefaultComponent
                    {...field}
                    label={"Логин"}
                    placeholder={"Введите логин"}
                    errorMessage={error?.message}
                  />
                )}
              />
              <Controller
                name="password"
                control={control}
                render={({ field, fieldState: { error } }) => (
                  <InputPasswordComponent
                    {...field}
                    label={"Пароль"}
                    placeholder={"Введите пароль"}
                    contentLeft={<></>}
                    errorMessage={error?.message}
                  />
                )}
              />
              <Controller
                name="confirm"
                control={control}
                render={({ field, fieldState: { error } }) => (
                  <InputPasswordComponent
                    {...field}
                    label={"Подтвердить пароль"}
                    placeholder={"Введите пароль еще раз"}
                    contentLeft={<></>}
                    errorMessage={error?.message}
                  />
                )}
              />
            </div>
            {signUpError && <span className={styles.error}>{signUpError}</span>}
            <ButtonComponent
              type="submit"
              text="Создать"
              className={styles.form__btn}
            />
          </form>
        </FormProvider>
      </div>
    </div>
  );
};
