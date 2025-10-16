"use client";

import { FC, useEffect, useState } from "react";

import { useNewsList } from "@/shared/libs/NewsListContext/useNewsList";
import { LinkComponent } from "@/shared/ui/links/LinkComponent/LinkComponent";
import { getFormattedDate } from "@/shared/utils/getFormattedDate";
import { useGetManyNewsQuery } from "@/shared/store/api/NewsAPI";
import { useHandleScroll } from "@/shared/hooks/useHandleScroll";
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
  const { handleScroll } = useHandleScroll(refetch);

  useEffect(() => {
    const scrollEvent = async () =>
      await handleScroll(data?.meta.hasMore, isFetching);

    window.addEventListener("scroll", scrollEvent);

    return () => window.removeEventListener("scroll", scrollEvent);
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
      {(currentNews &&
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
        ))) ?? (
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
