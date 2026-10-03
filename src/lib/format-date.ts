import { format, formatDistance, parseISO } from "date-fns";
import { ja } from "date-fns/locale";

export const formatDate = (dateStr: Date | string, formatStr = "yyyy.MM.dd") => {
  if (typeof dateStr === "string") {
    return format(parseISO(dateStr), formatStr);
  }
  return format(dateStr, formatStr);
};

export const formatTimeAgo = (dateStr: Date | string) => {
  const date = typeof dateStr === "string" ? parseISO(dateStr) : dateStr;

  return formatDistance(date, new Date(), { addSuffix: true, locale: ja });
};
