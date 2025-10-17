import { ROUTES } from "@/shared/config/routes";
import { ENDPOINTS } from "@/shared/config/endpoints";
import { HTTP_METHODS } from "@/shared/config/httpMethods";
import {
  UserGetInfoResponseDTO,
  UserUpdateRequestDTO,
  UserUpdateResponseDTO,
} from "@/shared/types/api/generated";
import { CoreAPI } from "./CoreAPI";

export const UsersAPI = CoreAPI.injectEndpoints({
  endpoints: (builder) => ({
    getMe: builder.query<UserGetInfoResponseDTO, void>({
      query: () => ({
        url: `${ROUTES.USERS}${ENDPOINTS.ME}`,
      }),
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
  overrideExisting: false,
});

export const { useGetMeQuery, useUpdateProfileMutation } = UsersAPI;
