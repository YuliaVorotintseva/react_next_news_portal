import { ENV } from "@/shared/config/env";
import { ROUTES } from "@/shared/config/routes";

export const getNewsData = async (
  forLastWeek: boolean = false,
  size: number = 10,
) => {
  try {
    const response = await fetch(
      `${ENV.apiUrl}${ROUTES.NEWS}?forLastWeek=${forLastWeek}&size=${size}`,
      {
        next: {
          revalidate: forLastWeek ? 7 * 24 * 60 * 60 : 60 * 60,
        },
      },
    );

    if (!response.ok) {
      throw new Error(`Failed to fetch news: ${response.status}`);
    }

    return response.json();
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

export async function getLastWeekNews(size: number = 10) {
  return getNewsData(true, size);
}

export async function getCurrentWeekNews(size: number = 10) {
  return getNewsData(false, size);
}
