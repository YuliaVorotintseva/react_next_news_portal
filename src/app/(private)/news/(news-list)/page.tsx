import { NewsListContent } from "@/pages/news/news-list";
import { getCurrentWeekNews } from "./getNewsData";

export const NewsListPage = async () => {
  const initialData = await getCurrentWeekNews(10);
  return (
    <div className="wrapper__news_list">
      <div className="container__news_list">
        <NewsListContent initialData={initialData} />
      </div>
    </div>
  );
};

export default NewsListPage;
