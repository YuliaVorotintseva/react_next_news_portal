"use client";

import { FC, useEffect, useState } from "react";
import { useRouter } from "next/navigation";

import { ROUTES } from "@/shared/config/routes";
import { useGetTopNewsQuery } from "@/shared/store/api/NewsAPI";
import { NewsGetTopResponseDTO } from "@/shared/types/api/generated";
import { getFormattedDate } from "@/shared/utils/getFormattedDate";
import { ButtonComponent } from "@/shared/ui/buttons/ButtonComponent/ButtonComponent";
import { DividerComponent } from "@/shared/ui/dividers/DividerComponent/DividerComponent";
import { SkeletonComponent } from "@/shared/ui/loaders/SkeletonComponent/SkeletonComponent";

import styles from "./TopNewsContent.module.scss";

const TopNewsContent: FC = () => {
  const router = useRouter();
  const { data: posts, isLoading, error } = useGetTopNewsQuery();
  const [currentNews, setCurrentNews] = useState<NewsGetTopResponseDTO[]>([]);
  const [showAll, setShowAll] = useState(false);

  useEffect(() => {
    if (posts?.length) {
      setCurrentNews(posts.slice(0, 5));
    }
  }, [posts]);

  const handleShowMore = () => {
    if (posts?.length) {
      setCurrentNews(posts);
      setShowAll(true);
    }
  };

  const handleShowLess = () => {
    if (posts?.length) {
      setCurrentNews(posts.slice(0, 5));
      setShowAll(false);
    }
  };

  if (error) {
    return (
      <div className={styles.container}>
        <h2>Популярные новости</h2>
        <div className={styles.error}>
          <span>Ошибка загрузки новостей</span>
        </div>
      </div>
    );
  }

  return (
    <>
      {isLoading ? (
        <SkeletonComponent />
      ) : (
        <div className={styles.container}>
          <h2>Популярные новости</h2>
          <div className={styles.news_list}>
            {currentNews.length > 0 ? (
              currentNews.map((news, index) => (
                <div key={`${news.id}-${index}`}>
                  <div
                    className={styles.news__item}
                    onClick={() => router.push(`${ROUTES.NEWS}/${news.id}`)}
                  >
                    <div className={styles.item__header}>
                      <div className={styles.header__title}>
                        <h3>{news.title}</h3>
                      </div>
                      <span className={styles.date}>
                        {getFormattedDate(news.createdAt.toString())}
                      </span>
                    </div>
                    <div className={styles.item__description}>
                      <p>{news.shortDescription}</p>
                    </div>
                  </div>
                  {index < currentNews.length - 1 && <DividerComponent />}
                </div>
              ))
            ) : (
              <div className={styles.info}>
                <span>Новости не найдены</span>
              </div>
            )}
          </div>

          {posts && posts.length > 5 && (
            <ButtonComponent
              variant="secondary"
              size="large"
              text={showAll ? "Скрыть" : "Показать еще"}
              onClick={showAll ? handleShowLess : handleShowMore}
              className={styles.toggle_button}
            />
          )}
        </div>
      )}
    </>
  );
};

export default TopNewsContent;
