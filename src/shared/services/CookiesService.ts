import Cookies from "js-cookie";

export const CookieServiceKeys = {
  ACCESS_TOKEN: "accessToken",
  REFRESH_TOKEN: "refreshToken",
};

export type CookieServiceKeysType =
  (typeof CookieServiceKeys)[keyof typeof CookieServiceKeys];

export const CookieService = {
  get: (key: CookieServiceKeysType) => Cookies.get(key),
  set: (
    key: CookieServiceKeysType,
    value: string,
    options?: Cookies.CookieAttributes,
  ) => {
    const defaultOptions: Cookies.CookieAttributes = {
      httpOnly: false,
      secure: process.env.NODE_ENV === "production",
      sameSite: "lax",
      path: "/",
      expires: 7,
      ...options,
    };
    Cookies.set(key, value, defaultOptions);
  },
  remove: (key: CookieServiceKeysType, options?: Cookies.CookieAttributes) => {
    Cookies.remove(key, { path: "/", ...options });
  },
};
