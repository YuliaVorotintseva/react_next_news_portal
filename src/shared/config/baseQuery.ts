import { fetchBaseQuery } from "@reduxjs/toolkit/query";

import { ENV } from "./env";
import {
  LocalStorageService,
  LocalStorageServiceKeys,
} from "../services/LocalStorageService";

export const baseQuery = fetchBaseQuery({
  baseUrl: ENV.apiUrl,
});

export const baseQueryWithAuth = fetchBaseQuery({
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
