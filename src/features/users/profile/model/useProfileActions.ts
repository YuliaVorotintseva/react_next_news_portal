import { ReactNode, useState } from "react";
import { useForm } from "react-hook-form";

import { useUpdateProfileMutation } from "@/shared/store/api/UsersAPI";
import {
  defaultProfileValues,
  ProfileFormData,
  ProfileFormResolver,
} from "../lib/form-resolver";

export const useProfileActions = ({
  onOpenToast,
  username,
}: {
  onOpenToast: (text: string, isSuccess: boolean) => ReactNode;
  username: string;
}) => {
  const [updateProfileError, setUpdateProfileError] = useState<string | null>(
    null,
  );
  const [updateProfile] = useUpdateProfileMutation();

  const [alertData, setAlertData] = useState<{
    text: string;
    isSuccess: boolean;
  }>({ text: "Данные успешно изменены", isSuccess: true });

  const methods = useForm<ProfileFormData>({
    defaultValues: { ...defaultProfileValues, username },
    resolver: ProfileFormResolver,
    mode: "onBlur",
  });

  const {
    handleSubmit,
    control,
    formState: { dirtyFields },
  } = methods;

  const onSubmit = handleSubmit(async (input) => {
    try {
      const { data } = await updateProfile(input);

      if (!data) {
        throw new Error("Не удалось обновить данные профиля");
      }

      setAlertData({ text: "Логин изменен", isSuccess: true });
    } catch (error: unknown) {
      console.log(error);
      setUpdateProfileError("Авторизация не выполнена");
      setAlertData({ text: "Не удалось изменить логин", isSuccess: false });
    } finally {
      onOpenToast(alertData.text, alertData.isSuccess);
    }
  });

  return {
    methods,
    control,
    dirtyFields,
    onSubmit,
    updateProfileError,
  };
};
