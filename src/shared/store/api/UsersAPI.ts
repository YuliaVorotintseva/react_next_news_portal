import { createApi } from "@reduxjs/toolkit/query/react";

import { ROUTES } from "@/shared/config/routes";
import { ENDPOINTS } from "@/shared/config/endpoints";
import { HTTP_METHODS } from "@/shared/config/httpMethods";
import {
  UserGetInfoResponseDTO,
  UserUpdateRequestDTO,
  UserUpdateResponseDTO,
} from "@/shared/types/api/generated";
import { baseQueryWithAuth } from "@/shared/config/baseQuery";

export const UsersAPI = createApi({
  reducerPath: "usersApi",
  baseQuery: baseQueryWithAuth,
  tagTypes: ["User"],
  endpoints: (builder) => ({
    getMe: builder.query<UserGetInfoResponseDTO, void>({
      query: () => ({
        url: `${ROUTES.USERS}${ENDPOINTS.ME}`,
      }),
      providesTags: ["User"],
    }),
    updateProfile: builder.mutation<
      UserUpdateResponseDTO,
      UserUpdateRequestDTO
    >({
      query: (userData) => ({
        url: ROUTES.USERS,
        method: HTTP_METHODS.PATCH,
        body: userData,
      }),
    }),
  }),
});

export const { useGetMeQuery, useUpdateProfileMutation } = UsersAPI;
