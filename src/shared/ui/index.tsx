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
import { TabsRoot, TabsRootProps } from "components/tabs/ui/root/tabs-root";
import {
  TabsList,
  TabsListProps,
} from "components/tabs/ui/tabs-list/tabs-list";
import {
  TabsTrigger,
  TabsTriggerProps,
} from "components/tabs/ui/tabs-trigger/tabs-trigger";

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

export const TabsRootComponent = TabsRoot as ComponentType<TabsRootProps>;

export const TabsListComponent = TabsList as ComponentType<TabsListProps>;

export const TabsTriggerComponent =
  TabsTrigger as ComponentType<TabsTriggerProps>;
