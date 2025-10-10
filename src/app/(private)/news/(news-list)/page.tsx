import { makeStore } from "@/shared/store/store";
import { NewsListContent } from "@/pages/news/news-list";
import { NewsServerAPI } from "@/shared/store/api/NewsServerAPI";

const NewsListPage = async () => {
  const store = makeStore();

  await store.dispatch(
    NewsServerAPI.endpoints.getManyNews.initiate({
      size: 10,
      forLastWeek: false,
    }),
  );

  const initialData = NewsServerAPI.endpoints.getManyNews.select({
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
