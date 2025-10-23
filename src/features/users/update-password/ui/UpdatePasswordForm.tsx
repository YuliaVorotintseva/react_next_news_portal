"use client";

import { FC, useState } from "react";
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
  const [isOpenAlert, setIsOpenAlert] = useState(false);
  const { methods, onSubmit, updatePasswordError, alertData } =
    useUpdatePasswordActions({
      onOpenAlert: () => setIsOpenAlert(true),
    });
  const {
    control,
    handleSubmit,
    formState: { errors },
  } = methods;

  return (
    <div className={styles.auth}>
      <div className={styles.auth__wrapper}>
        <BackButton onClick={onClick} />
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
              {errors.confirmNewPassword && (
                <span className={styles.error__special}>
                  {errors.confirmNewPassword.message}
                </span>
              )}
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
