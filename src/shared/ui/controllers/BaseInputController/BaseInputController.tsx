import { Controller, FieldValues } from "react-hook-form";

import { BaseInput } from "components/inputs/base-input/base-input";
import { ControllerProps } from "../ControllerProps";

export const BaseInputController = <T extends FieldValues>({
  name,
  control,
  label,
  placeholder,
}: ControllerProps<T>) => (
  <Controller
    name={name}
    control={control}
    rules={{ required: "Это поле должно быть заполнено" }}
    render={({ field }) => (
      <BaseInput label={label} placeholder={placeholder} {...field} />
    )}
  />
);
