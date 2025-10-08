import { ENV } from "@/shared/config/env";
import { ROUTES } from "@/shared/config/routes";

import { NewsPostPage } from "@/pages/news/news-post";

const getTopNews = async () => {
  const response = await fetch(`${ENV.apiUrl}${ROUTES.TOP_NEWS_IDS}`, {
    next: { revalidate: 3600 },
  }).then((res) => res.json());

  if (!response.ok) {
    throw new Error("Failed to fetch top news");
  }

  return response;
};

export const generateStaticParams = async () => {
  try {
    const posts = await getTopNews();

    if (!posts || posts.ids.length === 0) {
      return [];
    }

    return (posts.ids as string[]).map((id) => ({ id }));
  } catch (error: unknown) {
    console.log(`Error generating static params: ${error}`);
    return [];
  }
};

export default NewsPostPage;
