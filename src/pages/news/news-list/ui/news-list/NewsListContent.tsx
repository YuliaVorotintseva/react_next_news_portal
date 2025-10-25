"use client";

import { FC, useEffect, useState } from "react";

import { useNewsList } from "@/shared/libs/NewsListContext/useNewsList";
import { LinkComponent } from "@/shared/ui";
import { getFormattedDate } from "@/shared/utils/getFormattedDate";
import { useGetManyNewsQuery } from "@/shared/store/api/NewsAPI";
import { useHandleScroll } from "@/shared/hooks/useHandleScroll";
import { NewsGetManyResponseDTO } from "@/shared/types/api/generated";
import { ROUTES } from "@/shared/config/routes";

import styles from "./NewsListContent.module.scss";

type NewsListContentProps = {
  initialData: NewsGetManyResponseDTO;
};

const NewsListContent: FC<NewsListContentProps> = ({ initialData }) => {
  const { forLastWeek } = useNewsList();
  const [nextCursor, setNextCursor] = useState<string | undefined>(
    initialData.meta.nextCursor || undefined,
  );
  const { data, isFetching } = useGetManyNewsQuery({
    size: 10,
    forLastWeek,
    nextCursor,
  });
  const { handleScroll } = useHandleScroll();

  useEffect(() => {
    const scrollEvent = () =>
      handleScroll(data?.meta.hasMore, isFetching, () =>
        setNextCursor(data?.meta?.nextCursor || undefined),
      );

    window.addEventListener("scroll", scrollEvent);

    return () => window.removeEventListener("scroll", scrollEvent);
  }, [isFetching, data]);

  if (!data?.results) {
    return (
      <div className={styles.info}>
        <span>Новости не найдены</span>
      </div>
    );
  }

  return (
    <div className={styles.news__list}>
      {data &&
        data.results &&
        data.results.map((news, index) => (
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
        ))}

      {isFetching && <div>Загрузка дополнительных новостей...</div>}

      {!data?.meta.hasMore && data.results.length > 0 && (
        <div>Все новости загружены</div>
      )}
    </div>
  );
};

export default NewsListContent;
