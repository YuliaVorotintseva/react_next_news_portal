import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";

import { ENV } from "@/shared/config/env";
import {
  CookieService,
  CookieServiceKeys,
} from "@/shared/services/CookiesService";

const baseQuery = fetchBaseQuery({
  baseUrl: ENV.apiUrl,
  prepareHeaders: (headers) => {
    const accessToken = CookieService.get(CookieServiceKeys.ACCESS_TOKEN);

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
