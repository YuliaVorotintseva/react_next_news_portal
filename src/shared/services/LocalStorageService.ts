export const LocalStorageService = {
  setAccessToken: (accessToken: string) =>
    localStorage.setItem("accessToken", accessToken),
  getAccessToken: () => localStorage.getItem("accessToken"),
  deleteAccessToken: () => localStorage.removeItem("accessToken"),
  setRefreshToken: (refreshToken: string) =>
    localStorage.setItem("refreshToken", refreshToken),
  getRefreshToken: () => localStorage.getItem("refreshToken"),
  deleteRefreshToken: () => localStorage.removeItem("refreshToken"),
  setUsername: (username: string) => localStorage.setItem("username", username),
  getUsername: () => localStorage.getItem("username"),
  deleteUsername: () => localStorage.removeItem("username"),
};
