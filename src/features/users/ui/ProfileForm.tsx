"use client";

import { FC, useState } from "react";
import { useRouter } from "next/navigation";
import { Controller, FormProvider, useForm } from "react-hook-form";

import {
  LocalStorageService,
  LocalStorageServiceKeys,
} from "@/shared/services/LocalStorageService";
import { ROUTES } from "@/shared/config/routes";
import { Alert } from "@/shared/ui/alerts/Alert";
import {
  defaultProfileValues,
  ProfileFormData,
  ProfileFormResolver,
} from "./form-resolver";
import { UserUpdateRequestDTO } from "@/shared/types/api/generated";
import { useUpdateProfileMutation } from "@/shared/store/api/UsersAPI";
import { BackButton } from "@/shared/ui/buttons/BackButton/BackButton";
import { BaseInput } from "components/inputs/base-input/base-input";
import { InputPassword } from "components/inputs/input-password/input-password";
import Button from "components/buttons/button/button";

import styles from "./Form.module.scss";

type ProfileFormProps = {
  onClick: () => void;
};

export const ProfileForm: FC<ProfileFormProps> = ({ onClick }) => {
  const [updateProfileError, setUpdateProfileError] = useState<string | null>(
    null,
  );
  const [isOpenAlert, setIsOpenAlert] = useState(false);
  const router = useRouter();
  const [updateProfile] = useUpdateProfileMutation();
  const methods = useForm<ProfileFormData>({
    defaultValues: defaultProfileValues,
    resolver: ProfileFormResolver,
    mode: "onBlur",
  });
  const {
    control,
    handleSubmit,
    formState: { dirtyFields, errors },
  } = methods;

  const onSubmit = async (input: UserUpdateRequestDTO) => {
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
                <Controller
                  name="username"
                  control={control}
                  render={({ field }) => (
                    <>
                      <BaseInput
                        {...field}
                        label={"Логин"}
                        placeholder={"Введите логин"}
                      />
                      {errors.username && (
                        <span>{errors.username.message}</span>
                      )}
                    </>
                  )}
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
                <Controller
                  name="password"
                  control={control}
                  render={({ field }) => (
                    <>
                      <InputPassword
                        {...field}
                        label={"Пароль"}
                        placeholder={"Введите пароль"}
                        contentLeft={<></>}
                      />
                      {errors.password && (
                        <span>{errors.password.message}</span>
                      )}
                    </>
                  )}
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
            {updateProfileError && (
              <span className={styles.error}>{updateProfileError}</span>
            )}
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
