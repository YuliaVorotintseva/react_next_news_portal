"use client";

import { FC, useEffect } from "react";

import { useGetManyNewsQuery } from "@/shared/store/api/NewsAPI";
import { TopNewsList } from "@/features/news/ui/TopNewsList";
import { ROUTES } from "@/shared/config/routes";
import { getFormattedDate } from "@/shared/utils/getFormattedDate";
import Image from "next/image";
import Link from "components/link/link";

import styles from "./NewsListPage.module.scss";

export const NewsListPage: FC = () => {
  const { data, isFetching, refetch } = useGetManyNewsQuery({ size: 10 });

  const allNews = data?.results || [];

  useEffect(() => {
    const handleScroll = async () => {
      if (
        window.innerHeight + window.scrollY >=
        document.body.offsetHeight - 500
      ) {
        if (data?.meta.hasMore && !isFetching) {
          await refetch();
        }
      }
    };

    window.addEventListener("scroll", handleScroll);

    return () => window.removeEventListener("scroll", handleScroll);
  }, [isFetching, refetch]);

  return (
    <div className={styles.news__container}>
      <div className={styles.news__list}>
        {allNews.length !== 0 ? (
          allNews.map((news) => (
            <div key={news.id} className={styles.news__item_short}>
              <div className={styles.news__header}>
                <div className={styles.header__info}>
                  <h3>{news?.title}</h3>
                  <p>{getFormattedDate(news?.createdAt)}</p>
                </div>
                <div className={styles.header__description}>
                  <p>{news?.shortDescription}</p>
                  <Link
                    text="Читать больше"
                    href={`${ROUTES.NEWS}/${news.id}`}
                  />
                </div>
              </div>
              <Image src={news.imageUrl || ""} alt={news.title} />
            </div>
          ))
        ) : (
          <div className={styles.info}>
            <span>Новости не найдены</span>
          </div>
        )}

        {isFetching && <div>Загрузка дополнительных новостей...</div>}

        {!data?.meta.hasMore && allNews.length > 0 && (
          <div>Все новости загружены</div>
        )}
      </div>
      <TopNewsList />
    </div>
  );
};
