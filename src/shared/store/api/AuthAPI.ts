import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";

import { ROUTES } from "@/shared/config/routes";
import { ENV } from "@/shared/config/env";
import {
  RefreshTokenResponseDTO,
  SignInRequestDTO,
  SignInResponseDTO,
  SignUpRequestDTO,
  SignUpResponseDTO,
} from "@/shared/types/api/generated";

export const AuthAPI = createApi({
  reducerPath: "authApi",
  baseQuery: fetchBaseQuery({
    baseUrl: ENV.apiUrl,
  }),
  tagTypes: ["User"],
  endpoints: (builder) => ({
    signIn: builder.mutation<SignInResponseDTO, SignInRequestDTO>({
      query: (credentials) => ({
        url: ROUTES.SIGN_IN,
        method: "POST",
        body: credentials,
      }),
    }),
    signUp: builder.mutation<SignUpResponseDTO, SignUpRequestDTO>({
      query: (userData) => ({
        url: ROUTES.SIGN_UP,
        method: "POST",
        body: userData,
      }),
    }),
    refresh: builder.mutation<RefreshTokenResponseDTO, void>({
      query: () => ({
        url: ROUTES.REFRESH,
        method: "POST",
      }),
    }),
  }),
});

export const { useSignInMutation, useSignUpMutation, useRefreshMutation } =
  AuthAPI;
