"use client";

import { FC, useState } from "react";
import { useRouter } from "next/navigation";
import { FormProvider, useForm } from "react-hook-form";

import {
  LocalStorageService,
  LocalStorageServiceKeys,
} from "@/shared/services/LocalStorageService";
import { ROUTES } from "@/shared/config/routes";
import { Alert } from "@/shared/ui/alerts/Alert";
import { UpdateUserRequestData } from "@/shared/types/types";
import { useUpdateProfileMutation } from "@/shared/store/api/UsersAPI";
import { BackButton } from "@/shared/ui/buttons/BackButton/BackButton";
import { BaseInputController } from "@/shared/ui/controllers/BaseInputController/BaseInputController";
import { PasswordInputController } from "@/shared/ui/controllers/PasswordInputController/PasswordInputController";
import Button from "components/buttons/button/button";

import styles from "./Form.module.scss";

type ProfileFormProps = {
  onClick: () => void;
};

type ProfileFormData = {
  username: string;
  password: string;
};

export const ProfileForm: FC<ProfileFormProps> = ({ onClick }) => {
  const [updateProfileError, setUpdateProfileError] = useState<string | null>(
    null,
  );
  const [isOpenAlert, setIsOpenAlert] = useState(false);
  const router = useRouter();
  const [updateProfile] = useUpdateProfileMutation();
  const methods = useForm<ProfileFormData>({
    defaultValues: {
      username: LocalStorageService.get(LocalStorageServiceKeys.USERNAME),
      password: "",
    },
    mode: "onBlur",
  });
  const {
    control,
    handleSubmit,
    formState: { dirtyFields },
  } = methods;

  const onSubmit = async (input: UpdateUserRequestData) => {
    let errorMessage = "Авторизация не выполнена";
    try {
      const { data } = await updateProfile(input);

      if (!data) {
        errorMessage = "Не удалось обновить данные профиля";
        throw new Error(errorMessage);
      }

      LocalStorageService.set(LocalStorageServiceKeys.USERNAME, data.username);
      setIsOpenAlert(true);
    } catch (error: unknown) {
      console.log(error);
      setUpdateProfileError(errorMessage);
    }
  };

  return (
    <div className={styles.auth}>
      <div className={styles.auth__wrapper}>
        <BackButton onClick={() => router.replace(ROUTES.NEWS)} />
        <FormProvider {...methods}>
          <form className={styles.auth__form} onSubmit={handleSubmit(onSubmit)}>
            <h1 className={styles.form__title}>Личные данные</h1>
            <div className={styles.form__inputs}>
              <div className={styles.update__field}>
                <BaseInputController
                  name="username"
                  control={control}
                  label="Логин"
                  placeholder="Введите логин"
                />
                {dirtyFields.username && (
                  <div>
                    <Button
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
                <PasswordInputController
                  name="password"
                  control={control}
                  label="Пароль"
                  placeholder="Введите пароль"
                />
                <div>
                  <Button
                    size="small"
                    text="Изменить"
                    variant="secondary"
                    onClick={onClick}
                    style={{ height: 46 }}
                  />
                </div>
              </div>
            </div>
            {updateProfileError && <span>{updateProfileError}</span>}
          </form>
        </FormProvider>
      </div>
      {isOpenAlert && (
        <Alert
          text="Логин изменен"
          isSuccess={true}
          onClick={() => setIsOpenAlert(false)}
        />
      )}
    </div>
  );
};
