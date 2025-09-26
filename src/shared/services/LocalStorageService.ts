export const LocalStorageService = {
  setAccessToken: (accessToken: string) =>
    localStorage.setItem("accessToken", accessToken),
  getAccessToken: () => localStorage.getItem("accessToken"),
  setRefreshToken: (refreshToken: string) =>
    localStorage.setItem("refreshToken", refreshToken),
  getRefreshToken: () => localStorage.getItem("refreshToken"),
};
