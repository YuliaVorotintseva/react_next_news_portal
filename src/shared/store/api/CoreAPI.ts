import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";

import { ENV } from "@/shared/config/env";
import {
  LocalStorageService,
  LocalStorageServiceKeys,
} from "@/shared/services/LocalStorageService";

const baseQuery = fetchBaseQuery({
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
});

export const CoreAPI = createApi({
  reducerPath: "api",
  baseQuery,
  endpoints: () => ({}),
});
