"use client";

import { FC, useMemo, useState } from "react";
import { useRouter } from "next/navigation";

import { ROUTES } from "@/shared/config/routes";
import { useGetTopNewsQuery } from "@/shared/store/api/NewsAPI";
import { getFormattedDate } from "@/shared/utils/getFormattedDate";
import { ButtonComponent } from "@/shared/ui";
import { DividerComponent } from "@/shared/ui";
import { SkeletonComponent } from "@/shared/ui";

import styles from "./TopNewsContent.module.scss";

const TopNewsContent: FC = () => {
  const router = useRouter();
  const { data: posts = [], isLoading, error } = useGetTopNewsQuery();
  const [showAll, setShowAll] = useState(false);

  const currentNews = useMemo(
    () => (showAll ? posts : posts.slice(0, 5)),
    [posts, showAll],
  );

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

  if (isLoading) {
    return (
      <SkeletonComponent
        variant="square"
        style={{ width: "30vw", height: "80vh" }}
      />
    );
  }

  return (
    <div className={styles.container}>
      <h2>Популярные новости</h2>
      <div className={styles.news_list}>
        {(currentNews &&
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
                </div>
                <span className={styles.date}>
                  {getFormattedDate(news.createdAt.toString())}
                </span>
              </div>
              <div className={styles.item__description}>
                <p>{news.shortDescription}</p>
              </div>
              {index < currentNews.length - 1 && <DividerComponent />}
            </div>
          ))) ?? (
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
          onClick={showAll ? () => setShowAll(false) : () => setShowAll(true)}
          className={styles.toggle_button}
        />
      )}
    </div>
  );
};

export default TopNewsContent;
