"use client";

import { FC } from "react";
import { useRouter } from "next/navigation";

import { getFormattedDate } from "@/shared/utils/getFormattedDate";
import { NewsGetOneResponseDTO } from "@/shared/types/api/generated";
import { BackButton } from "@/shared/ui/buttons/BackButton/BackButton";
import NotFoundError from "./not-found-error/not-found";

import styles from "./NewsPostContent.module.scss";

type NewsPostProps = {
  post: NewsGetOneResponseDTO;
};

const NewsPostContent: FC<NewsPostProps> = ({ post }) => {
  const router = useRouter();

  if (!post) {
    return <NotFoundError />;
  }

  return (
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
  );
};

export default NewsPostContent;
