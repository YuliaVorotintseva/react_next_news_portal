import { format, parseISO } from "date-fns";
import { ru } from "date-fns/locale";

export const getFormattedDate = (str: string) =>
  format(parseISO(str), "d MMMM, yyyy", { locale: ru });
