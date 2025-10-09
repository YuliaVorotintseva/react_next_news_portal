"use client";

import { FC, useEffect, useState } from "react";
import { useRouter } from "next/navigation";

import { ROUTES } from "@/shared/config/routes";
import { NewsGetTopResponseDTO } from "@/shared/types/api/generated";
import { getFormattedDate } from "@/shared/utils/getFormattedDate";
import { useGetTopNewsQuery } from "@/shared/store/api/NewsAPI";
import { ButtonComponent } from "@/shared/ui/buttons/ButtonComponent/ButtonComponent";
import { SpinnerComponent } from "@/shared/ui/spinners/SpinnerComponent/SpinnerComponent";
import { DividerComponent } from "@/shared/ui/dividers/DividerComponent/DividerComponent";

import styles from "./TopNewsList.module.scss";

const TopNewsList: FC = () => {
  const router = useRouter();
  const { data: posts, isLoading } = useGetTopNewsQuery();
  const [currentNews, setCurrentNews] = useState<NewsGetTopResponseDTO[]>([]);

  useEffect(() => {
    posts &&
      posts?.length !== 0 &&
      setCurrentNews(currentNews.concat(posts.slice(0, 5)));
  }, [posts]);

  return (
    <>
      {isLoading ? (
        <SpinnerComponent />
      ) : (
        <div>
          <div className={styles.container}>
            <h2>Популярные новости</h2>
            <div>
              {currentNews ? (
                currentNews.map((news, index) => (
                  <div key={index}>
                    <div
                      className={styles.news__item}
                      onClick={() => router.push(`${ROUTES.NEWS}/${news.id}`)}
                    >
                      <div className={styles.item__header}>
                        <div className={styles.header__title}>
                          <h3>{news.title}</h3>
                        </div>
                        <span>
                          {getFormattedDate(news.createdAt.toString())}
                        </span>
                      </div>
                      <div className={styles.item__description}>
                        <p>{news.shortDescription}</p>
                      </div>
                    </div>
                    <DividerComponent />
                  </div>
                ))
              ) : (
                <div className={styles.info}>
                  <span>Новости не найдены</span>
                </div>
              )}
            </div>
            {currentNews.length < 10 ? (
              <ButtonComponent
                variant="secondary"
                size="large"
                text="Показать еще"
                onClick={() =>
                  setCurrentNews(
                    currentNews.concat((posts && posts.slice(5)) || []),
                  )
                }
                style={{ width: "100%" }}
              />
            ) : (
              <ButtonComponent
                variant="secondary"
                size="large"
                text="Скрыть"
                onClick={() =>
                  setCurrentNews((posts && posts.slice(0, 5)) || [])
                }
                style={{ width: "100%" }}
              />
            )}
          </div>
        </div>
      )}
    </>
  );
};

export default TopNewsList;
