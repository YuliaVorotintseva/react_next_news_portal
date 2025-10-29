import { useEffect, useRef } from "react";

interface UseHandleScrollProps {
  hasNextPage?: boolean;
  isLoading?: boolean;
  nextCursor?: string | null;
  onLoadMore: (cursor: string | undefined) => void;
}

export const useHandleScroll = ({
  hasNextPage = false,
  isLoading = false,
  nextCursor,
  onLoadMore,
}: UseHandleScrollProps) => {
  const nextCursorRef = useRef(nextCursor);

  useEffect(() => {
    nextCursorRef.current = nextCursor;
  }, [nextCursor]);

  useEffect(() => {
    const handleScroll = () => {
      if (
        hasNextPage &&
        !isLoading &&
        window.innerHeight + window.scrollY >= document.body.offsetHeight - 100
      ) {
        onLoadMore(nextCursorRef.current || undefined);
      }
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, [hasNextPage, isLoading, onLoadMore]);
};
