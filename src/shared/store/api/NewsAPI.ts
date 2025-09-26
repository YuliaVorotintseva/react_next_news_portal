import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";

import {
  GetLastNewsResponseData,
  GetManyNewsParams,
  GetManyNewsResponseData,
  News,
} from "@/shared/types/types";
import { REQUEST_URL } from "@/shared/config/env";
import { ROUTES } from "@/shared/config/routes";

export const NewsAPI = createApi({
  reducerPath: "newsApi",
  baseQuery: fetchBaseQuery({
    baseUrl: REQUEST_URL,
  }),
  tagTypes: ["News"],
  endpoints: (builder) => ({
    getManyNews: builder.infiniteQuery<
      GetManyNewsResponseData,
      GetManyNewsParams,
      string
    >({
      infiniteQueryOptions: {
        initialPageParam: "1",
        getNextPageParam: (lastPage) =>
          lastPage.meta.hasMore ? lastPage.meta.nextCursor : undefined,
      },
      query: (args: GetManyNewsParams & { pageParam?: string }) => ({
        url: ROUTES.NEWS,
        params: {
          size: args.size || 10,
          forLastWeek: args.forLastWeek || false,
          nextCursor: args.pageParam,
        },
      }),
      providesTags: ["News"],
      serializeQueryArgs: ({ endpointName, queryArgs }) => ({
        endpointName,
        size: queryArgs?.size,
        forLastWeek: queryArgs?.forLastWeek,
      }),
    }),
    getTopNews: builder.query<GetManyNewsResponseData, void>({
      query: () => ({
        url: ROUTES.TOP_NEWS,
      }),
    }),
    getLastNewsIds: builder.query<GetLastNewsResponseData, { amount?: number }>(
      {
        query: ({ amount = 10 }) => ({
          url: ROUTES.TOP_NEWS_IDS,
          params: { amount },
        }),
      },
    ),
    getOne: builder.query<News, { id: string }>({
      query: ({ id }) => ({
        url: `${ROUTES.NEWS}/${id}`,
      }),
      providesTags: ["News"],
    }),
  }),
});

export const {
  useGetManyNewsInfiniteQuery,
  useGetLastNewsIdsQuery,
  useGetOneQuery,
  useGetTopNewsQuery,
} = NewsAPI;
