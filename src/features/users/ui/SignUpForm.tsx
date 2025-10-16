"use client";

import { FC, useState } from "react";
import { useRouter } from "next/navigation";
import { Controller, FormProvider, useForm } from "react-hook-form";

import { ROUTES } from "@/shared/config/routes";
import {
  LocalStorageService,
  LocalStorageServiceKeys,
} from "@/shared/services/LocalStorageService";
import { ENDPOINTS } from "@/shared/config/endpoints";
import { useSignUpMutation } from "@/shared/store/api/AuthAPI";
import {
  defaultSignUpValues,
  SignUpFormData,
  SignUpFormResolver,
} from "./form-resolver";
import { BackButton } from "@/shared/ui/buttons/BackButton/BackButton";
import { SignInRequestDTO } from "@/shared/types/api/generated";
import { BaseInputComponent } from "@/shared/ui/inputs/BaseInputComponent/BaseInputComponent";
import { InputPasswordComponent } from "@/shared/ui/inputs/InputPasswordComponent/InputPasswordComponent";
import { ButtonComponent } from "@/shared/ui/buttons/ButtonComponent/ButtonComponent";

import styles from "./Form.module.scss";

const SignUpForm: FC = () => {
  const [signUpError, setSignUpError] = useState<string | null>(null);
  const router = useRouter();
  const [signUp] = useSignUpMutation();
  const methods = useForm<SignUpFormData>({
    defaultValues: defaultSignUpValues,
    resolver: SignUpFormResolver,
    mode: "onBlur",
  });
  const {
    control,
    handleSubmit,
    formState: { errors },
  } = methods;

  const onSubmit = async (input: SignInRequestDTO & { confirm: string }) => {
    try {
      setSignUpError(null);

      const { data } = await signUp(input);
      if (!data) {
        throw new Error("Регистрация не выполнена");
      }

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
      setSignUpError("Пароли не совпадают");
    }
  };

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
                    <BaseInputComponent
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

export default SignUpForm;
