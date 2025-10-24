"use client";

import { FC, useState } from "react";
import { useRouter } from "next/navigation";
import { format, parseISO } from "date-fns";
import { Controller, FormProvider } from "react-hook-form";

import {
  ButtonComponent,
  InputDefaultComponent,
  InputPasswordComponent,
} from "@/shared/ui";
import { ROUTES } from "@/shared/config/routes";
import { Alert } from "@/shared/ui/alerts/Alert";
import { useGetMeQuery } from "@/shared/store/api/UsersAPI";
import { useProfileActions } from "../model/useProfileActions";
import { BackButton } from "@/shared/ui/buttons/BackButton/BackButton";

import styles from "../../styles/Form.module.scss";

type ProfileFormProps = {
  onClick: () => void;
};

export const ProfileForm: FC<ProfileFormProps> = ({ onClick }) => {
  const [isOpenAlert, setIsOpenAlert] = useState(false);
  const { data: user } = useGetMeQuery();
  const router = useRouter();
  const {
    methods,
    control,
    dirtyFields,
    onSubmit,
    alertData,
    updateProfileError,
  } = useProfileActions({
    onOpenAlert: () => setIsOpenAlert(true),
  });

  return (
    <div className={styles.auth}>
      <div className={styles.auth__wrapper}>
        <BackButton onClick={() => router.replace(ROUTES.NEWS)} />
        <FormProvider {...methods}>
          <form className={styles.auth__form} onSubmit={onSubmit}>
            <h1 className={styles.form__title}>Личные данные</h1>
            <div className={styles.form__inputs}>
              <div className={styles.update__field}>
                <Controller
                  name="username"
                  control={control}
                  render={({ field, fieldState: { error } }) => (
                    <InputDefaultComponent
                      {...field}
                      label={"Логин"}
                      placeholder={"Введите логин"}
                      errorMessage={error?.message}
                    />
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
                    <div className={styles.input__with_info}>
                      <InputPasswordComponent
                        {...field}
                        label={"Пароль"}
                        value={"Password123!"}
                        contentLeft={<></>}
                        disabled
                      />
                      <span className={styles.message}>
                        {user &&
                          `Изменен ${format(parseISO(user.updatedAt), "d.MM.yy")}`}
                      </span>
                    </div>
                  )}
                />
                <div className={styles.btn__change}>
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
