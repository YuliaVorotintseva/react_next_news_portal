import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";

const baseSchema = z.string().min(1, "Это поле должно быть заполнено");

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

const signUpFormSchema = z.object({
  username: baseSchema,
  password: passwordSchema,
  confirm: passwordSchema,
});

const profileFormSchema = z.object({
  usermame: baseSchema,
  password: passwordSchema,
});

const updatePasswordFormSchema = z.object({
  currentPassword: passwordSchema,
  newPassword: passwordSchema,
  confirmNewPassword: passwordSchema,
});

export type SignUpFormData = z.infer<typeof signUpFormSchema>;
export type ProfileFormData = z.infer<typeof profileFormSchema>;
export type UpdatePasswordFormData = z.infer<typeof updatePasswordFormSchema>;

export const SignUpFormResolver = zodResolver(signUpFormSchema);
export const ProfileFormResolver = zodResolver(profileFormSchema);
export const UpdatePasswordFormResolver = zodResolver(updatePasswordFormSchema);
