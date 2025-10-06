export const LocalStorageServiceKeys = {
  ACCESS_TOKEN: "accessToken",
  REFRESH_TOKEN: "refreshToken",
  USERNAME: "username",
};

export type LocalStorageServiceKeysType =
  (typeof LocalStorageServiceKeys)[keyof typeof LocalStorageServiceKeys];

export const LocalStorageService = {
  get: (key: LocalStorageServiceKeysType) => localStorage.getItem(key),
  set: (key: LocalStorageServiceKeysType, value: string) =>
    localStorage.setItem(key, value),
  remove: (key: LocalStorageServiceKeysType) => localStorage.removeItem(key),
};
