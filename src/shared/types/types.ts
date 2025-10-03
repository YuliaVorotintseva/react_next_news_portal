export interface User {
  id: string;
  username: string;
  createdAt: string;
  updatedAt: string;
}

export interface RequestData {
  username: string;
  password: string;
}

export interface ResponseData {
  accessToken: string;
  refreshToken: string;
}

export interface UpdatePasswordData {
  password: string;
  newPassword: string;
}

export interface UpdateUserRequestData {
  username?: string;
  passwordData?: UpdatePasswordData;
}

export interface News {
  id: string;
  title: string;
  description: string;
  shortDescription: string;
  imageUrl?: string;
  createdAt: string;
}

export interface CursorPaginatedMeta {
  hasMore: boolean;
  nextCursor?: string;
  total?: number;
}

export interface GetManyNewsParams {
  size?: number;
  nextCursor?: string;
  forLastWeek?: boolean;
}

export interface GetManyNewsResponseData {
  results: News[];
  meta: CursorPaginatedMeta;
}

export interface GetLastNewsResponseData {
  ids: string[];
}

export interface NewsListContextType {
  forLastWeek: boolean;
  setForLastWeek: (value: boolean) => void;
}
