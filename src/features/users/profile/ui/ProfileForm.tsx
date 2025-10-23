"use client";

import { FC, useState } from "react";
import { useRouter } from "next/navigation";
import { Controller, FormProvider } from "react-hook-form";

import {
  ButtonComponent,
  InputDefaultComponent,
  InputPasswordComponent,
} from "@/shared/ui";
import { ROUTES } from "@/shared/config/routes";
import { Alert } from "@/shared/ui/alerts/Alert";
import { useProfileActions } from "../model/useProfileActions";
import { BackButton } from "@/shared/ui/buttons/BackButton/BackButton";

import styles from "../../styles/Form.module.scss";

type ProfileFormProps = {
  onClick: () => void;
};

export const ProfileForm: FC<ProfileFormProps> = ({ onClick }) => {
  const [isOpenAlert, setIsOpenAlert] = useState(false);
  const router = useRouter();
  const { methods, onSubmit, alertData, updateProfileError } =
    useProfileActions({
      onOpenAlert: () => setIsOpenAlert(true),
    });
  const {
    control,
    handleSubmit,
    formState: { dirtyFields, errors },
  } = methods;

  return (
    <div className={styles.auth}>
      <div className={styles.auth__wrapper}>
        <BackButton onClick={() => router.replace(ROUTES.NEWS)} />
        <FormProvider {...methods}>
          <form className={styles.auth__form} onSubmit={handleSubmit(onSubmit)}>
            <h1 className={styles.form__title}>Личные данные</h1>
            <div className={styles.form__inputs}>
              <div className={styles.update__field}>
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
                {dirtyFields.username && (
                  <div>
                    <ButtonComponent
                      size="small"
                      text="Изменить"
                      variant="primary"
                      type="submit"
                      style={{ height: 46, backgroundColor: "#000000" }}
                    />
                  </div>
                )}
              </div>
              <div className={styles.update__field}>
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
                <div>
                  <ButtonComponent
                    size="small"
                    text="Изменить"
                    variant="secondary"
                    onClick={onClick}
                    style={{ height: 46 }}
                  />
                </div>
              </div>
              {updateProfileError && (
                <span className={styles.error}>{updateProfileError}</span>
              )}
            </div>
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
