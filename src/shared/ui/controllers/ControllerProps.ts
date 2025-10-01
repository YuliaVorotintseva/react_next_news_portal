import { FieldValues, UseControllerProps } from "react-hook-form";

export type ControllerProps<T extends FieldValues> = UseControllerProps<T> & {
  label: string;
  placeholder: string;
};
