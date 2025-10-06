"use client";

import { FC, useState } from "react";
import { useRouter } from "next/navigation";
import { FormProvider, useForm } from "react-hook-form";

import {
  useGetMeQuery,
  useUpdateProfileMutation,
} from "@/shared/store/api/UsersAPI";
import { UpdateUserRequestData } from "@/shared/types/types";
import {
  LocalStorageService,
  LocalStorageServiceKeys,
} from "@/shared/services/LocalStorageService";
import { Alert } from "@/shared/ui/alerts/Alert";
import { BackButton } from "@/shared/ui/buttons/BackButton/BackButton";
import { PasswordInputController } from "@/shared/ui/controllers/PasswordInputController/PasswordInputController";
import Button from "components/buttons/button/button";

import styles from "./Form.module.scss";

type UpdatePasswordFormData = {
  currentPassword: string;
  newPassword: string;
  confirmNewPassword: string;
};

export const UpdatePasswordForm: FC = () => {
  const [updatePasswordError, setUpdatePasswordError] = useState<string | null>(
    null,
  );
  const [isOpenAlert, setIsOpenAlert] = useState(false);
  const router = useRouter();
  const { data: user } = useGetMeQuery();
  const [updateProfile] = useUpdateProfileMutation();
  const methods = useForm<UpdatePasswordFormData>({
    defaultValues: {
      newPassword: "",
      confirmNewPassword: "",
    },
    mode: "onBlur",
  });
  const { control, handleSubmit } = methods;

  const onSubmit = async (input: UpdatePasswordFormData) => {
    let errorMessage = "Не удалось обновить пароль";
    try {
      setUpdatePasswordError(null);

      if (input.confirmNewPassword !== input.newPassword) {
        errorMessage = "Вы не подтвердили новый пароль";
        throw new Error(errorMessage);
      }

      const updateData: UpdateUserRequestData = {
        username: user?.username,
        passwordData: {
          password: input.currentPassword,
          newPassword: input.newPassword,
        },
      };

      const { data } = await updateProfile(updateData);
      if (!data) {
        throw new Error(errorMessage);
      }

      LocalStorageService.set(LocalStorageServiceKeys.USERNAME, data.username);
      setIsOpenAlert(true);
    } catch (error: unknown) {
      console.log(error);
      setUpdatePasswordError(errorMessage);
    }
  };

  return (
    <div className={styles.auth}>
      <div className={styles.auth__wrapper}>
        <BackButton onClick={() => router.back()} />
        <FormProvider {...methods}>
          <form className={styles.auth__form} onSubmit={handleSubmit(onSubmit)}>
            <h1 className={styles.form__title}>Пароль</h1>
            <div className={styles.form__inputs}>
              <PasswordInputController
                name="currentPassword"
                control={control}
                label="Текущий пароль"
                placeholder="Введите текущий пароль"
              />
              <PasswordInputController
                name="newPassword"
                control={control}
                label="Новый пароль"
                placeholder="Введите новый пароль"
              />
              <PasswordInputController
                name="confirmNewPassword"
                control={control}
                label="Подтвердите новый пароль"
                placeholder="Введите новый пароль еще раз"
              />
            </div>
            {updatePasswordError && <span>{updatePasswordError}</span>}
            <Button
              type="submit"
              size="large"
              text="Сохранить"
              className={styles.form__btn}
            />
          </form>
        </FormProvider>
      </div>
      {isOpenAlert && (
        <Alert
          text="Пароль изменен"
          isSuccess={true}
          onClick={() => setIsOpenAlert(false)}
        />
      )}
    </div>
  );
};
