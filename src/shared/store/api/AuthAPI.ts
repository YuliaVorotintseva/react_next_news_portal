import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";

import { RequestData, ResponseData } from "@/shared/types/types";
import { REQUEST_URL } from "@/shared/config/env";
import { ROUTES } from "@/shared/config/routes";

export const AuthAPI = createApi({
  reducerPath: "authApi",
  baseQuery: fetchBaseQuery({
    baseUrl: REQUEST_URL,
  }),
  tagTypes: ["User"],
  endpoints: (builder) => ({
    signIn: builder.mutation<ResponseData, RequestData>({
      query: (credentials) => ({
        url: ROUTES.SIGN_IN,
        method: "POST",
        body: credentials,
      }),
    }),
    signUp: builder.mutation<ResponseData, RequestData>({
      query: (userData) => ({
        url: ROUTES.SIGN_UP,
        method: "POST",
        body: userData,
      }),
    }),
    refresh: builder.mutation<ResponseData, void>({
      query: () => ({
        url: ROUTES.REFRESH,
        method: "POST",
      }),
    }),
  }),
});

export const { useSignInMutation, useSignUpMutation, useRefreshMutation } =
  AuthAPI;
