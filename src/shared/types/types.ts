export interface GetManyNewsParams {
  size?: number;
  nextCursor?: string;
  forLastWeek?: boolean;
}

export interface NewsListContextType {
  forLastWeek: boolean;
  setForLastWeek: (value: boolean) => void;
}
