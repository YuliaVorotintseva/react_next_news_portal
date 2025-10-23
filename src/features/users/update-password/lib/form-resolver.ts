import z from "zod";
import { zodResolver } from "@hookform/resolvers/zod";

const passwordSchema = z
  .string()
  .min(1, "Это поле должно быть заполнено")
  .min(8, "Пароль должен содержать минимум 8 символов")
  .regex(/[A-Z]/, "Пароль должен содержать заглавную букву")
  .regex(/[0-9]/, "Пароль должен содержать цифру")
  .regex(
    /[~!?@#$%^&*\-+(){}\[\]><|"'.,:;]/,
    "Пароль должен содержать минимум один из следующих символов: ~!?@#$%^&*_-+()[]{}></|\"'.,:;",
  );

const updatePasswordFormSchema = z
  .object({
    currentPassword: passwordSchema,
    newPassword: passwordSchema,
    confirmNewPassword: passwordSchema,
  })
  .refine((data) => data.newPassword === data.confirmNewPassword, {
    message: "Вы не подтвердили новый пароль",
    path: ["confirmNewPassword"],
  });

export type UpdatePasswordFormData = z.infer<typeof updatePasswordFormSchema>;

export const UpdatePasswordFormResolver = zodResolver(updatePasswordFormSchema);

export const defaultUpdatePasswordValues: UpdatePasswordFormData = {
  currentPassword: "",
  newPassword: "",
  confirmNewPassword: "",
};
