import { notFound } from "next/navigation";

import { NewsPostContent } from "../../../../pages/news/news-post/ui/NewsPostContent";
import { getNewsIds, getOneNewsPost } from "@/shared/utils/ServerApi";

export const generateStaticParams = async () => {
  try {
    const result = await getNewsIds(10);

    if (result.error || !result.data?.ids) {
      return [];
    }

    return result.data.ids.map((id) => ({ id }));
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
  const result = await getOneNewsPost(id);

  if (result.error || !result.data) {
    notFound();
  }

  return <NewsPostContent post={result.data} />;
};

export default NewsPostPage;
