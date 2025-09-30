import { FC, useState } from "react";
import { useRouter } from "next/router";

import { News } from "@/shared/types/types";
import { ROUTES } from "@/shared/config/routes";
import { useGetTopNewsQuery } from "@/shared/store/api/NewsAPI";
import { Divider } from "../../../../packages/ui-kit/src/components/divider/divider";
import Spinner from "../../../../packages/ui-kit/src/components/spinner/spinner";
import Button from "../../../../packages/ui-kit/src/components/buttons/button/button";

import styles from "./TopNewsList.module.scss";

export const TopNewsList: FC = () => {
  const router = useRouter();
  const { data, isLoading } = useGetTopNewsQuery();
  const [currentNews, setCurrentNews] = useState<News[]>([]);

  if (!data) {
    return <span>Популярные новости не найдены</span>;
  } else {
    setCurrentNews(data.results.slice(0, 5));
  }

  return (
    <>
      {isLoading ? (
        <Spinner />
      ) : (
        <div className={styles.container}>
          <h3>Популярные новости</h3>
          <div>
            {currentNews.map((news) => (
              <>
                <div
                  className={styles.news__item}
                  onClick={() => router.push(`${ROUTES.NEWS}/${news.id}`)}
                >
                  <div className={styles.item__header}>
                    <h5>{news.title}</h5>
                    <span>{news.createdAt}</span>
                  </div>
                  <p>{news.shortDescription}</p>
                </div>
                <Divider />
              </>
            ))}
          </div>
          <Button
            text="Показать еще"
            onClick={() =>
              setCurrentNews(currentNews.concat(data.results.slice(5)))
            }
          />
        </div>
      )}
    </>
  );
};
