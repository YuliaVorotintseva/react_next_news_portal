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

const signUpFormSchema = z
  .object({
    username: z.string().min(1, "Это поле должно быть заполнено"),
    password: passwordSchema,
    confirm: passwordSchema,
  })
  .refine((data) => data.password === data.confirm, {
    message: "Вы не подтвердили пароль",
    path: ["confirm"],
  });

export type SignUpFormData = z.infer<typeof signUpFormSchema>;

export const SignUpFormResolver = zodResolver(signUpFormSchema);

export const defaultSignUpValues = {
  username: "",
  password: "",
  confirm: "",
};
