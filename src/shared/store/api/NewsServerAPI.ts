import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";

import { GetManyNewsParams } from "@/shared/types/types";
import { ROUTES } from "@/shared/config/routes";
import { ENV } from "@/shared/config/env";
import {
  NewsGetLastResponseDTO,
  NewsGetManyResponseDTO,
  NewsGetOneResponseDTO,
  NewsGetTopResponseDTO,
} from "@/shared/types/api/generated";

export const NewsServerAPI = createApi({
  reducerPath: "newsServerApi",
  baseQuery: fetchBaseQuery({
    baseUrl: ENV.apiUrl,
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
      providesTags: ["News"],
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
  useGetManyNewsQuery: useGetManyNewsServerQuery,
  useGetLastNewsIdsQuery: useGetLastNewsIdsServerQuery,
  useGetOneQuery: useGetOneServerQuery,
  useGetTopNewsQuery: useGetTopNewsServerQuery,
} = NewsServerAPI;
