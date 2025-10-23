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

const signInFormSchema = z.object({
  username: z.string().min(1, "Это поле должно быть заполнено"),
  password: passwordSchema,
});

export type SignInFormData = z.infer<typeof signInFormSchema>;

export const SignInFormResolver = zodResolver(signInFormSchema);

export const defaultSignInValues: SignInFormData = {
  username: "",
  password: "",
};
