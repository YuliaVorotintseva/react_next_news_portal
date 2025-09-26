import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";

import { REQUEST_URL } from "@/shared/config/env";
import { UpdateUserRequestData, User } from "@/shared/types/types";
import { ROUTES } from "@/shared/config/routes";

export const UsersAPI = createApi({
  reducerPath: "usersApi",
  baseQuery: fetchBaseQuery({
    baseUrl: REQUEST_URL,
  }),
  tagTypes: ["User"],
  endpoints: (builder) => ({
    getMe: builder.query<User, void>({
      query: () => ({
        url: ROUTES.ME,
      }),
      providesTags: ["User"],
    }),
    updateProfile: builder.mutation<User, UpdateUserRequestData>({
      query: (userData) => ({
        url: ROUTES.USERS,
        method: "PATCH",
        body: userData,
      }),
    }),
  }),
});

export const { useGetMeQuery, useUpdateProfileMutation } = UsersAPI;
