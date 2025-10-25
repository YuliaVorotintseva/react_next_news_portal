export const useHandleScroll = () => {
  const handleScroll = (
    hasMore: boolean = false,
    isFetching: boolean = false,
    onSetNextCursor: () => void,
  ) => {
    if (
      window.innerHeight + window.scrollY >=
      document.body.offsetHeight - 100
    ) {
      if (hasMore && !isFetching) {
        onSetNextCursor();
      }
    }
  };

  return { handleScroll };
};
