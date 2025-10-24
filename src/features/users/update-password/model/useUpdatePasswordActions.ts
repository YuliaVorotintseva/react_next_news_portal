import { ReactNode, useState } from "react";
import { useForm } from "react-hook-form";

import {
  defaultUpdatePasswordValues,
  UpdatePasswordFormData,
  UpdatePasswordFormResolver,
} from "../lib/form-resolver";
import {
  UserUpdatePasswordDTO,
  UserUpdateRequestDTO,
} from "@/shared/types/api/generated";
import {
  useGetMeQuery,
  useUpdateProfileMutation,
} from "@/shared/store/api/UsersAPI";

export const useUpdatePasswordActions = ({
  onOpenToast,
}: {
  onOpenToast: (text: string, isSuccess: boolean) => ReactNode;
}) => {
  const [updatePasswordError, setUpdatePasswordError] = useState<string | null>(
    null,
  );
  const [alertData, setAlertData] = useState<{
    text: string;
    isSuccess: boolean;
  }>({ text: "Данные успешно изменены", isSuccess: true });
  const { data: user } = useGetMeQuery();
  const [updateProfile] = useUpdateProfileMutation();

  const methods = useForm<UpdatePasswordFormData>({
    defaultValues: defaultUpdatePasswordValues,
    resolver: UpdatePasswordFormResolver,
    mode: "onBlur",
  });

  const { handleSubmit, control } = methods;

  const onSubmit = handleSubmit(async (input) => {
    const errorMessage = "Не удалось обновить пароль";
    try {
      setUpdatePasswordError(null);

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

      setAlertData({ text: "Пароль изменен", isSuccess: true });
    } catch (error: unknown) {
      console.log(error);
      setUpdatePasswordError(errorMessage);
      setAlertData({ text: "Не удалось сохранить пароль", isSuccess: false });
    } finally {
      onOpenToast(alertData.text, alertData.isSuccess);
    }
  });

  return { updatePasswordError, methods, control, onSubmit };
};
