import dayjs from 'dayjs';
import 'dayjs/locale/uk';
import 'dayjs/locale/en'; // add more locales if needed

export const formatReadableDate = (
  isoDate: string,
  locale: string = 'en',
): string => {
  return dayjs(isoDate).locale(locale).format('DD MMMM');
};
