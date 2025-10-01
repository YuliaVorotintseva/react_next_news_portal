import { Controller, FieldValues } from "react-hook-form";

import { InputPassword } from "components/inputs/input-password/input-password";
import { ControllerProps } from "../ControllerProps";

export const PasswordInputController = <T extends FieldValues>({
  name,
  control,
  label,
  placeholder,
}: ControllerProps<T>) => (
  <Controller
    name={name}
    control={control}
    rules={{
      required: "Это поле должно быть заполнено",
      validate: (value) => {
        if (!value || value.trim() === "") {
          return true;
        }

        if (value.length < 8) {
          return "Пароль должен содержать минимум 8 символов";
        }

        if (!/[A-Z]/.test(value)) {
          return "Пароль должен содержать заглавную букву";
        }

        if (!/[0-9]/.test(value)) {
          return "Пароль должен содержать цифру";
        }

        if (!/[~!?@#$%^&*\-(){}><|"'.,:;]/.test(value)) {
          return "Пароль должен содержать минимум один из следующих символов: ~!?@#$%^&*_-+()[]{}></|\"'.,:;";
        }
      },
    }}
    render={({ field }) => (
      <InputPassword {...field} label={label} placeholder={placeholder} />
    )}
  />
);
