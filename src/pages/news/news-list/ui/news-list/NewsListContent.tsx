"use client";

import { FC, useEffect, useState } from "react";

import { useNewsList } from "@/app/(private)/news/(news-list)/(context)/useNewsList";
import { LinkComponent } from "@/shared/ui/links/LinkComponent/LinkComponent";
import { getFormattedDate } from "@/shared/utils/getFormattedDate";
import { useGetManyNewsQuery } from "@/shared/store/api/NewsAPI";
import {
  GetNewsResponseDTO,
  NewsGetManyResponseDTO,
} from "@/shared/types/api/generated";
import { ROUTES } from "@/shared/config/routes";

import styles from "./NewsListContent.module.scss";

type NewsListContentProps = {
  initialData: NewsGetManyResponseDTO;
};

const NewsListContent: FC<NewsListContentProps> = ({ initialData }) => {
  const { forLastWeek } = useNewsList();
  const { data, isFetching, refetch } = useGetManyNewsQuery({
    size: 10,
    forLastWeek,
  });
  const [currentNews, setCurrentNews] = useState<GetNewsResponseDTO[]>(
    initialData.results,
  );

  useEffect(() => {
    const handleScroll = async () => {
      if (
        window.innerHeight + window.scrollY >=
        document.body.offsetHeight - 100
      ) {
        if (data?.meta.hasMore && !isFetching) {
          await refetch();
        }
      }
    };

    window.addEventListener("scroll", handleScroll);

    return () => window.removeEventListener("scroll", handleScroll);
  }, [isFetching, refetch]);

  useEffect(() => {
    data &&
      data.results.length !== 0 &&
      setCurrentNews(currentNews.concat(data.results));
  }, [data]);

  useEffect(() => {
    data && data.results && setCurrentNews(data.results);
  }, [forLastWeek]);

  return (
    <div className={styles.news__list}>
      {currentNews.length !== 0 ? (
        currentNews.map((news, index) => (
          <div key={index} className={styles.news__item_short}>
            <div className={styles.news__header}>
              <div className={styles.header__info}>
                <div className={styles.header__title}>
                  <h3>{news?.title}</h3>
                </div>
                <p>{getFormattedDate(news?.createdAt.toString())}</p>
              </div>
              <div className={styles.header__description}>
                <p>{news?.shortDescription}</p>
                <LinkComponent
                  text="Читать больше"
                  href={`${ROUTES.NEWS}/${news.id}`}
                />
              </div>
            </div>
            <img src={news.imageUrl || undefined} alt={news.title} />
          </div>
        ))
      ) : (
        <div className={styles.info}>
          <span>Новости не найдены</span>
        </div>
      )}

      {isFetching && <div>Загрузка дополнительных новостей...</div>}

      {!data?.meta.hasMore && currentNews.length > 0 && (
        <div>Все новости загружены</div>
      )}
    </div>
  );
};

export default NewsListContent;
