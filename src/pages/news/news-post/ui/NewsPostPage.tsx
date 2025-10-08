"use client";

import { FC, use } from "react";
import { useRouter } from "next/navigation";

import { useGetOneQuery } from "@/shared/store/api/NewsAPI";
import { getFormattedDate } from "@/shared/utils/getFormattedDate";
import { BackButton } from "@/shared/ui/buttons/BackButton/BackButton";
import { SpinnerComponent } from "@/shared/ui/spinners/SpinnerComponent/SpinnerComponent";
import NotFoundError from "./not-found-error/not-found";

import styles from "./NewsPostPage.module.scss";

type NewsPostProps = {
  params: Promise<{ id: string }>;
};

export const NewsPostPage: FC<NewsPostProps> = ({ params }) => {
  const router = useRouter();
  const { id } = use(params);
  const { data: post, isLoading } = useGetOneQuery({ id });

  if (!post) {
    return <NotFoundError />;
  }

  return (
    <>
      {isLoading ? (
        <SpinnerComponent />
      ) : (
        <div className={styles.news}>
          <BackButton onClick={() => router.back()} />
          <div className={styles.news__header}>
            <div className={styles.header__info}>
              <h3>{post.title}</h3>
              <p>{getFormattedDate(post.createdAt)}</p>
            </div>
            <p>{post.shortDescription}</p>
          </div>
          <div className={styles.news__main}>
            <p>{post.description}</p>
            <img
              src={post.imageUrl || undefined}
              alt={post.title}
              className={styles.img}
            />
          </div>
        </div>
      )}
    </>
  );
};
