import { makeStore } from "@/shared/store/store";
import { NewsAPI } from "@/shared/store/api/NewsAPI";
import NewsListContent from "@/pages/news/news-list";

const NewsListPage = async () => {
  const store = makeStore();

  await store.dispatch(
    NewsAPI.endpoints.getManyNews.initiate({
      size: 10,
      forLastWeek: false,
    }),
  );

  const initialData = NewsAPI.endpoints.getManyNews.select({
    size: 10,
    forLastWeek: false,
  })(store.getState());

  const resultInitialData =
    initialData && initialData.data
      ? initialData.data
      : {
          results: [],
          meta: { hasMore: false, nextCursor: null, total: 0 },
        };

  return (
    <div className="wrapper__news_list">
      <div className="container__news_list">
        <NewsListContent initialData={resultInitialData} />
      </div>
    </div>
  );
};

export default NewsListPage;
