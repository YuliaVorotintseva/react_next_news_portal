import { ComponentType } from "react";

import { InputPassword } from "components/inputs/input-password/input-password";
import { BaseInputProps } from "components/inputs/base-input/base-input";

export const InputPasswordComponent =
  InputPassword as ComponentType<BaseInputProps>;
