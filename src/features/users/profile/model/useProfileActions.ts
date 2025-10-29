import { useState } from "react";
import { useForm } from "react-hook-form";

import { useUpdateProfileMutation } from "@/shared/store/api/UsersAPI";
import {
  defaultProfileValues,
  ProfileFormData,
  ProfileFormResolver,
} from "../lib/form-resolver";
import { showToast } from "@/shared/utils/showToast";

export const useProfileActions = ({ username }: { username: string }) => {
  const [updateProfileError, setUpdateProfileError] = useState<string | null>(
    null,
  );
  const [updateProfile] = useUpdateProfileMutation();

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

      showToast("Логин изменен", true);
    } catch (error: unknown) {
      console.log(error);
      setUpdateProfileError("Авторизация не выполнена");
      showToast("Не удалось изменить логин", false);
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
