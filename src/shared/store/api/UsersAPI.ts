import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";

import {
  LocalStorageService,
  LocalStorageServiceKeys,
} from "@/shared/services/LocalStorageService";
import { ROUTES } from "@/shared/config/routes";
import { ENV } from "@/shared/config/env";
import {
  UserGetInfoResponseDTO,
  UserUpdateRequestDTO,
  UserUpdateResponseDTO,
} from "@/shared/types/api/generated";

export const UsersAPI = createApi({
  reducerPath: "usersApi",
  baseQuery: fetchBaseQuery({
    baseUrl: ENV.apiUrl,
    prepareHeaders: (headers) => {
      const accessToken = LocalStorageService.get(
        LocalStorageServiceKeys.ACCESS_TOKEN,
      );

      if (accessToken != null) {
        headers.set("Authorization", `Bearer ${accessToken}`);
      }

      return headers;
    },
  }),
  tagTypes: ["User"],
  endpoints: (builder) => ({
    getMe: builder.query<UserGetInfoResponseDTO, void>({
      query: () => ({
        url: ROUTES.ME,
      }),
      providesTags: ["User"],
    }),
    updateProfile: builder.mutation<
      UserUpdateResponseDTO,
      UserUpdateRequestDTO
    >({
      query: (userData) => ({
        url: ROUTES.USERS,
        method: "PATCH",
        body: userData,
      }),
    }),
  }),
});

export const { useGetMeQuery, useUpdateProfileMutation } = UsersAPI;
