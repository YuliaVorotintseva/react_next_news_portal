import { createApi } from "@reduxjs/toolkit/query/react";

import { HTTP_METHODS } from "@/shared/config/httpMethods";
import { ENDPOINTS } from "@/shared/config/endpoints";
import { ROUTES } from "@/shared/config/routes";
import {
  RefreshTokenResponseDTO,
  SignInRequestDTO,
  SignInResponseDTO,
  SignUpRequestDTO,
  SignUpResponseDTO,
} from "@/shared/types/api/generated";
import { baseQuery } from "@/shared/config/baseQuery";

export const AuthAPI = createApi({
  reducerPath: "authApi",
  baseQuery: baseQuery,
  tagTypes: ["User"],
  endpoints: (builder) => ({
    signIn: builder.mutation<SignInResponseDTO, SignInRequestDTO>({
      query: (credentials) => ({
        url: `${ROUTES.AUTH}${ENDPOINTS.SIGN_IN}`,
        method: HTTP_METHODS.POST,
        body: credentials,
      }),
    }),
    signUp: builder.mutation<SignUpResponseDTO, SignUpRequestDTO>({
      query: (userData) => ({
        url: `${ROUTES.AUTH}${ENDPOINTS.SIGN_UP}`,
        method: HTTP_METHODS.POST,
        body: userData,
      }),
    }),
    refresh: builder.mutation<RefreshTokenResponseDTO, void>({
      query: () => ({
        url: `${ROUTES.AUTH}${ENDPOINTS.REFRESH}`,
        method: HTTP_METHODS.POST,
      }),
    }),
  }),
});

export const { useSignInMutation, useSignUpMutation, useRefreshMutation } =
  AuthAPI;
