import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";

import { GetManyNewsParams } from "@/shared/types/types";
import { ROUTES } from "@/shared/config/routes";
import { ENV } from "@/shared/config/env";
import {
  LocalStorageService,
  LocalStorageServiceKeys,
} from "@/shared/services/LocalStorageService";
import {
  NewsGetLastResponseDTO,
  NewsGetManyResponseDTO,
  NewsGetOneResponseDTO,
  NewsGetTopResponseDTO,
} from "@/shared/types/api/generated";

export const NewsAPI = createApi({
  reducerPath: "newsApi",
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
  tagTypes: ["News"],
  endpoints: (builder) => ({
    getManyNews: builder.query<NewsGetManyResponseDTO, GetManyNewsParams>({
      query: (args) => ({
        url: ROUTES.NEWS,
        params: {
          size: args.size || 10,
          forLastWeek: args.forLastWeek || false,
          nextCursor: args.nextCursor,
        },
      }),
      merge: (currentCache, newPage) => {
        if (!currentCache.results) {
          return newPage;
        }
        return {
          ...newPage,
          data: [...currentCache.results, ...newPage.results],
          meta: newPage.meta,
        };
      },
      serializeQueryArgs: ({ endpointName, queryArgs }) => {
        return {
          endpointName,
          size: queryArgs.size,
          forLastWeek: queryArgs.forLastWeek,
        };
      },
      forceRefetch({ currentArg, previousArg }) {
        return currentArg?.nextCursor !== previousArg?.nextCursor;
      },
      providesTags: ["News"],
      keepUnusedDataFor: 24 * 7 * 60 ** 2,
    }),
    getTopNews: builder.query<Array<NewsGetTopResponseDTO>, void>({
      query: () => ({
        url: ROUTES.TOP_NEWS,
      }),
    }),
    getLastNewsIds: builder.query<NewsGetLastResponseDTO, { amount?: number }>({
      query: ({ amount = 10 }) => ({
        url: ROUTES.TOP_NEWS_IDS,
        params: { amount },
      }),
    }),
    getOne: builder.query<NewsGetOneResponseDTO, { id: string }>({
      query: ({ id }) => ({
        url: `${ROUTES.NEWS}/${id}`,
      }),
      providesTags: ["News"],
    }),
  }),
});

export const {
  useGetManyNewsQuery,
  useGetLastNewsIdsQuery,
  useGetOneQuery,
  useGetTopNewsQuery,
} = NewsAPI;
