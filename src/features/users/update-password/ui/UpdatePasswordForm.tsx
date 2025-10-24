"use client";

import { FC } from "react";
import { toast, ToastContainer } from "react-toastify";
import { Controller, FormProvider } from "react-hook-form";

import { ButtonComponent, InputPasswordComponent } from "@/shared/ui";
import { Alert } from "@/shared/ui/alerts/Alert";
import { BackButton } from "@/shared/ui/buttons/BackButton/BackButton";
import { useUpdatePasswordActions } from "../model/useUpdatePasswordActions";

import styles from "../../styles/Form.module.scss";

type UpdatePasswordFormProps = {
  onClick: () => void;
};

export const UpdatePasswordForm: FC<UpdatePasswordFormProps> = ({
  onClick,
}) => {
  const handleOpenToast = (text: string, isSuccess: boolean) =>
    toast(<Alert text={text} isSuccess={isSuccess} />, { autoClose: false });

  const { methods, control, onSubmit, updatePasswordError } =
    useUpdatePasswordActions({ onOpenToast: handleOpenToast });

  return (
    <div className={styles.auth}>
      <div className={styles.auth__wrapper}>
        <BackButton onClick={onClick} />
        <FormProvider {...methods}>
          <form className={styles.auth__form} onSubmit={onSubmit}>
            <h1 className={styles.form__title}>Пароль</h1>
            <div className={styles.form__inputs}>
              <Controller
                name="currentPassword"
                control={control}
                render={({ field, fieldState: { error } }) => (
                  <InputPasswordComponent
                    {...field}
                    label={"Текущий пароль"}
                    placeholder={"Введите текущий пароль"}
                    contentLeft={<></>}
                    errorMessage={error?.message}
                  />
                )}
              />
              <Controller
                name="newPassword"
                control={control}
                render={({ field, fieldState: { error } }) => (
                  <InputPasswordComponent
                    {...field}
                    label={"Новый пароль"}
                    placeholder={"Введите новый пароль"}
                    contentLeft={<></>}
                    errorMessage={error?.message}
                  />
                )}
              />
              <Controller
                name="confirmNewPassword"
                control={control}
                render={({ field, fieldState: { error } }) => (
                  <InputPasswordComponent
                    {...field}
                    label={"Подтвердите новый пароль"}
                    placeholder={"Введите новый пароль еще раз"}
                    contentLeft={<></>}
                    errorMessage={error?.message}
                  />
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
      <ToastContainer />
    </div>
  );
};
