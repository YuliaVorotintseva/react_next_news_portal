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
  const {
    control,
    handleSubmit,
    formState: { errors },
  } = methods;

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
                  <div>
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
                  </div>
                )}
              />
              <Controller
                name="confirm"
                control={control}
                render={({ field }) => (
                  <div>
                    <InputPasswordComponent
                      {...field}
                      label={"Подтвердить пароль"}
                      placeholder={"Введите пароль еще раз"}
                      contentLeft={<></>}
                    />
                    {errors.confirm && (
                      <span className={styles.error__special}>
                        {errors.confirm.message}
                      </span>
                    )}
                  </div>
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
