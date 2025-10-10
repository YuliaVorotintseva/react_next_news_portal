import { NewsServerAPI } from "../store/api/NewsServerAPI";
import { makeStore } from "../store/store";

export const getNewsIds = async (amount: number) => {
  const store = makeStore();

  const result = await store.dispatch(
    NewsServerAPI.endpoints.getLastNewsIds.initiate({ amount }),
  );

  await store.dispatch(NewsServerAPI.util.getRunningQueriesThunk());

  return result;
};

export const getOneNewsPost = async (id: string) => {
  const store = makeStore();

  const result = await store.dispatch(
    NewsServerAPI.endpoints.getOne.initiate({ id }),
  );

  await store.dispatch(NewsServerAPI.util.getRunningQueriesThunk());

  return result;
};

export const getNewsData = async (
  forLastWeek: boolean = false,
  size: number = 10,
) => {
  try {
    const store = makeStore();

    const result = await store.dispatch(
      NewsServerAPI.endpoints.getManyNews.initiate({
        forLastWeek,
        size,
      }),
    );

    if (result.error) {
      throw new Error(`Failed to fetch news: ${result.error}`);
    }

    return (
      result.data || {
        results: [],
        meta: {
          hasMore: false,
          nextCursor: null,
          total: 0,
        },
      }
    );
  } catch (error) {
    console.error("Error fetching news:", error);
    return {
      results: [],
      meta: {
        hasMore: false,
        nextCursor: null,
        total: 0,
      },
    };
  }
};
