import { useState } from "react";
import { useForm } from "react-hook-form";

import { useUpdateProfileMutation } from "@/shared/store/api/UsersAPI";
import {
  defaultProfileValues,
  ProfileFormData,
  ProfileFormResolver,
} from "../lib/form-resolver";

export const useProfileActions = ({
  onOpenAlert,
}: {
  onOpenAlert: () => void;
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
    defaultValues: defaultProfileValues,
    resolver: ProfileFormResolver,
    mode: "onBlur",
  });

  const {
    handleSubmit,
    control,
    formState: { dirtyFields },
  } = methods;

  const onSubmit = handleSubmit(async (input) => {
    let errorMessage = "Авторизация не выполнена";
    try {
      const { data } = await updateProfile(input);

      if (!data) {
        errorMessage = "Не удалось обновить данные профиля";
        throw new Error(errorMessage);
      }

      setAlertData({ text: "Логин изменен", isSuccess: true });
    } catch (error: unknown) {
      console.log(error);
      setUpdateProfileError(errorMessage);
      setAlertData({ text: "Не удалось изменить логин", isSuccess: false });
    } finally {
      onOpenAlert();
    }
  });

  return {
    methods,
    control,
    dirtyFields,
    onSubmit,
    updateProfileError,
    alertData,
  };
};
