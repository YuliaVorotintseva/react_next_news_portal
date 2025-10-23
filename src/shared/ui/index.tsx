"use client";

import { ComponentType } from "react";

import Button, { ButtonProps } from "components/buttons/button/button";
import IconButton, {
  IconButtonProps,
} from "components/buttons/icon-button/icon-button";
import { Divider, DividerProps } from "components/divider/divider";
import { InputDefault } from "components/inputs/input-default/input-default";
import { BaseInputProps } from "components/inputs/base-input/base-input";
import { InputPassword } from "components/inputs/input-password/input-password";
import Link, { LinkProps } from "components/link/link";
import { Skeleton, SkeletonProps } from "components/skeleton/skeleton";
import Spinner, { SpinnerProps } from "components/spinner/spinner";

export const ButtonComponent = Button as ComponentType<ButtonProps>;

export const IconButtonComponent = IconButton as ComponentType<IconButtonProps>;

export const DividerComponent = Divider as ComponentType<DividerProps>;

export const InputDefaultComponent =
  InputDefault as ComponentType<BaseInputProps>;

export const InputPasswordComponent =
  InputPassword as ComponentType<BaseInputProps>;

export const LinkComponent = Link as ComponentType<LinkProps>;

export const SkeletonComponent = Skeleton as ComponentType<SkeletonProps>;

export const SpinnerComponent = Spinner as ComponentType<SpinnerProps>;
