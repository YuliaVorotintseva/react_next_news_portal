import { NewsListContent } from "@/pages/news/news-list";
import { ROUTES } from "@/shared/config/routes";
import { ENV } from "@/shared/config/env";

export const getNewsData = async (
  forLastWeek: boolean = false,
  size: number = 10,
) => {
  const response = await fetch(
    `${ENV.apiUrl}${ROUTES.NEWS}?forLastWeek=${forLastWeek}&size=${size}`,
    {
      next: { revalidate: forLastWeek ? 24 * 7 * 60 ** 2 : 60 ** 2 },
    },
  );

  if (!response.ok) {
    throw new Error("Failed to fetch top news");
  }

  const results = await response.json();
  return results;
};

const NewsListPage = async () => {
  const initialData = await getNewsData();
  return NewsListContent(initialData);
};

export default NewsListPage;
