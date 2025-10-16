import { createApi } from "@reduxjs/toolkit/query/react";

import { baseQuery } from "@/shared/config/baseQuery";
import { ENDPOINTS } from "@/shared/config/endpoints";
import { ROUTES } from "@/shared/config/routes";
import {
  NewsGetLastResponseDTO,
  NewsGetManyResponseDTO,
  NewsGetOneResponseDTO,
  NewsGetTopResponseDTO,
} from "@/shared/types/api/generated";

interface GetManyNewsParams {
  size?: number;
  nextCursor?: string;
  forLastWeek?: boolean;
}

export const NewsAPI = createApi({
  reducerPath: "newsApi",
  baseQuery: baseQuery,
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
        url: `${ROUTES.NEWS}${ENDPOINTS.TOP_NEWS}`,
      }),
    }),

    getLastNewsIds: builder.query<NewsGetLastResponseDTO, { amount?: number }>({
      query: ({ amount = 10 }) => ({
        url: `${ROUTES.NEWS}${ENDPOINTS.TOP_NEWS_IDS}`,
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
