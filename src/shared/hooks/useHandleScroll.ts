export const useHandleScroll = (refetch: () => void) => {
  const handleScroll = async (
    hasMore: boolean = false,
    isFetching: boolean = false,
  ) => {
    if (
      window.innerHeight + window.scrollY >=
      document.body.offsetHeight - 100
    ) {
      if (hasMore && !isFetching) {
        await refetch();
      }
    }
  };

  return { handleScroll };
};
