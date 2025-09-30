"use client";

import { FC, useState } from "react";
import { useRouter } from "next/navigation";
import { Controller, FormProvider, useForm } from "react-hook-form";

import { ROUTES } from "@/shared/config/routes";
import { LocalStorageService } from "@/shared/services/LocalStorageService";
import { useSignUpMutation } from "@/shared/store/api/AuthAPI";
import { RequestData } from "@/shared/types/types";
import { BackIcon } from "@/shared/assets/icons/BackIcon";
import { BaseInput } from "../../../../packages/ui-kit/src/components/inputs/base-input/base-input";
import IconButton from "../../../../packages/ui-kit/src/components/buttons/icon-button/icon-button";
import Button from "../../../../packages/ui-kit/src/components/buttons/button/button";

import styles from "./Form.module.scss";

type SignUpFormData = {
  username: string;
  password: string;
  confirm: string;
};

const SignUpForm: FC = () => {
  const [signUpError, setSignUpError] = useState<string | null>(null);
  const router = useRouter();
  const [signUp] = useSignUpMutation();
  const methods = useForm<SignUpFormData>({
    defaultValues: {
      username: "",
      password: "",
      confirm: "",
    },
    mode: "onBlur",
  });
  const { control, handleSubmit } = methods;

  const onSubmit = async (input: RequestData & { confirm: string }) => {
    try {
      setSignUpError(null);

      const { data } = await signUp(input);
      if (!data) {
        throw new Error("Регистрация не выполнена");
      }

      LocalStorageService.setAccessToken(data.accessToken);
      LocalStorageService.setRefreshToken(data.refreshToken);

      router.push(ROUTES.NEWS);
    } catch (error: unknown) {
      console.log(error);
      setSignUpError("Пароли не совпадают");
    }
  };

  return (
    <div className={styles.auth}>
      <div className={styles.auth__wrapper}>
        <IconButton
          size="small"
          icon={<BackIcon />}
          className={styles.btn__to_signin}
          onClick={() => router.push(ROUTES.SIGN_IN)}
        />
        <FormProvider {...methods}>
          <form className={styles.auth__form} onSubmit={handleSubmit(onSubmit)}>
            <h3 className={styles.form__title}>Создать аккаунт</h3>
            <div className={styles.form__inputs}>
              <Controller
                name="username"
                control={control}
                rules={{ required: "Это поле должно быть заполнено" }}
                render={({ field }) => (
                  <BaseInput
                    {...field}
                    label="Логин"
                    placeholder="Введите логин"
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
              <Controller
                name="confirm"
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
                    label="Подтвердить пароль"
                    placeholder="Введите пароль еще раз"
                  />
                )}
              />
            </div>
            {signUpError && <span>{signUpError}</span>}
            <Button type="submit" text="Создать" className={styles.form__btn} />
          </form>
        </FormProvider>
      </div>
    </div>
  );
};

export default SignUpForm;
