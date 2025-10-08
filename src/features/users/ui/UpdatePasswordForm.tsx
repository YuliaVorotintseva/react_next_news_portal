"use client";

import { FC, useState } from "react";
import { useRouter } from "next/navigation";
import { Controller, FormProvider, useForm } from "react-hook-form";

import {
  useGetMeQuery,
  useUpdateProfileMutation,
} from "@/shared/store/api/UsersAPI";
import {
  LocalStorageService,
  LocalStorageServiceKeys,
} from "@/shared/services/LocalStorageService";
import { Alert } from "@/shared/ui/alerts/Alert";
import { BackButton } from "@/shared/ui/buttons/BackButton/BackButton";
import {
  defaultUpdatePasswordValues,
  UpdatePasswordFormData,
  UpdatePasswordFormResolver,
} from "./form-resolver";
import {
  UserUpdatePasswordDTO,
  UserUpdateRequestDTO,
} from "@/shared/types/api/generated";
import { InputPasswordComponent } from "@/shared/ui/inputs/InputPasswordComponent/InputPasswordComponent";
import { ButtonComponent } from "@/shared/ui/buttons/ButtonComponent/ButtonComponent";

import styles from "./Form.module.scss";

export const UpdatePasswordForm: FC = () => {
  const [updatePasswordError, setUpdatePasswordError] = useState<string | null>(
    null,
  );
  const [isOpenAlert, setIsOpenAlert] = useState(false);
  const [alertData, setAlertData] = useState<{
    text: string;
    isSuccess: boolean;
  }>({ text: "Данные успешно изменены", isSuccess: true });
  const router = useRouter();
  const { data: user } = useGetMeQuery();
  const [updateProfile] = useUpdateProfileMutation();
  const methods = useForm<UpdatePasswordFormData>({
    defaultValues: defaultUpdatePasswordValues,
    resolver: UpdatePasswordFormResolver,
    mode: "onBlur",
  });
  const {
    control,
    handleSubmit,
    formState: { errors },
  } = methods;

  const onSubmit = async (input: UpdatePasswordFormData) => {
    let errorMessage = "Не удалось обновить пароль";
    try {
      setUpdatePasswordError(null);

      if (input.confirmNewPassword !== input.newPassword) {
        errorMessage = "Вы не подтвердили новый пароль";
        throw new Error(errorMessage);
      }

      const updatePasswordData: UserUpdatePasswordDTO = {
        password: input.currentPassword,
        newPassword: input.newPassword,
      };

      const updateData: UserUpdateRequestDTO = {
        username: user?.username,
        passwordData: updatePasswordData,
      };

      const { data } = await updateProfile(updateData);
      if (!data) {
        throw new Error(errorMessage);
      }

      LocalStorageService.set(LocalStorageServiceKeys.USERNAME, data.username);
      setAlertData({ text: "Пароль изменен", isSuccess: true });
    } catch (error: unknown) {
      console.log(error);
      setUpdatePasswordError(errorMessage);
      setAlertData({ text: "Не удалось сохранить пароль", isSuccess: false });
    } finally {
      setIsOpenAlert(true);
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
              <Controller
                name="currentPassword"
                control={control}
                render={({ field }) => (
                  <div>
                    <InputPasswordComponent
                      {...field}
                      label={"Текущий пароль"}
                      placeholder={"Введите текущий пароль"}
                      contentLeft={<></>}
                    />
                    {errors.currentPassword && (
                      <span className={styles.error__special}>
                        {errors.currentPassword.message}
                      </span>
                    )}
                  </div>
                )}
              />
              <Controller
                name="newPassword"
                control={control}
                render={({ field }) => (
                  <div>
                    <InputPasswordComponent
                      {...field}
                      label={"Новый пароль"}
                      placeholder={"Введите новый пароль"}
                      contentLeft={<></>}
                    />
                    {errors.newPassword && (
                      <span className={styles.error__special}>
                        {errors.newPassword.message}
                      </span>
                    )}
                  </div>
                )}
              />
              <Controller
                name="confirmNewPassword"
                control={control}
                render={({ field }) => (
                  <div>
                    <InputPasswordComponent
                      {...field}
                      label={"Подтвердите новый пароль"}
                      placeholder={"Введите новый пароль еще раз"}
                      contentLeft={<></>}
                    />
                    {errors.confirmNewPassword && (
                      <span className={styles.error__special}>
                        {errors.confirmNewPassword.message}
                      </span>
                    )}
                  </div>
                )}
              />
              {updatePasswordError && (
                <span className={styles.error}>{updatePasswordError}</span>
              )}
            </div>
            <ButtonComponent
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
          text={alertData.text}
          isSuccess={alertData.isSuccess}
          onClick={() => setIsOpenAlert(false)}
        />
      )}
    </div>
  );
};
