"use client";

import { FC, use } from "react";
import Image from "next/image";
import { useRouter } from "next/navigation";

import { useGetOneQuery } from "@/shared/store/api/NewsAPI";
import { BackIcon } from "@/shared/assets/icons/BackIcon";
import { ROUTES } from "@/shared/config/routes";
import { getFormattedDate } from "@/shared/utils/getFormattedDate";
import IconButton from "../../../../../packages/ui-kit/src/components/buttons/icon-button/icon-button";
import Spinner from "../../../../../packages/ui-kit/src/components/spinner/spinner";

import styles from "./NewsPostPage.module.scss";

type NewsPostProps = {
  params: Promise<{ id: string }>;
};

export const NewsPostPage: FC<NewsPostProps> = ({ params }) => {
  const router = useRouter();
  const { id } = use(params);
  const { data: post, isLoading } = useGetOneQuery({ id });

  if (!post) {
    return <span>Новость не найдена</span>;
  }

  return (
    <>
      <IconButton
        size="small"
        icon={<BackIcon />}
        className={styles.btn__to_news}
        onClick={() => router.push(ROUTES.NEWS)}
      />
      {isLoading ? (
        <Spinner />
      ) : (
        <div className={styles.news}>
          <div className={styles.news__header}>
            <div className={styles.header__info}>
              <h3>{post.title}</h3>
              <p>{getFormattedDate(post.createdAt)}</p>
            </div>
            <p>{post.shortDescription}</p>
          </div>
          <div className={styles.news__main}>
            <p>{post.description}</p>
            <Image
              src={new URL(post.imageUrl)}
              width={500}
              height={500}
              alt={post.title}
            />
          </div>
        </div>
      )}
    </>
  );
};
