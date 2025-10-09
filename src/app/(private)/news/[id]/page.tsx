import { notFound } from "next/navigation";

import { ENV } from "@/shared/config/env";
import { ROUTES } from "@/shared/config/routes";
import { NewsPostContent } from "../../../../pages/news/news-post/ui/NewsPostContent";

const getTopNews = async () => {
  try {
    const response = await fetch(`${ENV.apiUrl}${ROUTES.TOP_NEWS_IDS}`, {
      next: { revalidate: 3600 },
    });

    if (!response.ok) {
      throw new Error("Failed to fetch top news");
    }

    const results = await response.json();
    return results.ids as string[];
  } catch (error: unknown) {
    console.log(error);
  }
};

const getNewsPost = async (id: string) => {
  try {
    const response = await fetch(`${ENV.apiUrl}${ROUTES.NEWS}/${id}`, {
      next: { revalidate: 60 ** 2 },
    });

    if (!response.ok) {
      throw new Error(`Failed to fetch news post with id: ${id}`);
    }

    const results = await response.json();
    return results;
  } catch (error: unknown) {
    console.log(error);
  }
};

export const generateStaticParams = async () => {
  try {
    const posts = await getTopNews();

    if (!posts || posts.length === 0) {
      return [];
    }

    return posts.map((id) => ({ id }));
  } catch (error: unknown) {
    console.log(`Error generating static params: ${error}`);
    return [];
  }
};

type NewsPostPageProps = {
  params: Promise<{ id: string }>;
};

const NewsPostPage = async ({ params }: NewsPostPageProps) => {
  const { id } = await params;
  const post = await getNewsPost(id);

  if (!post) {
    notFound();
  }

  return <NewsPostContent post={post} />;
};

export default NewsPostPage;
