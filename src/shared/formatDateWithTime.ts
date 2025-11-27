export const formatDateWithTime = (
  date: Date | string,
  locale: string = 'en-US',
): string => {
  const d = typeof date === 'string' ? new Date(date) : date;
  if (isNaN(d.getTime())) return '';

  const day = d.getDate().toString().padStart(2, '0');

  const monthFormatter = new Intl.DateTimeFormat(locale, { month: 'long' });
  const month = monthFormatter.format(d); // November / листопад

  const timeFormatter = new Intl.DateTimeFormat(locale, {
    hour: '2-digit',
    minute: '2-digit',
    hour12: false,
  });
  const time = timeFormatter.format(d); // 20:59

  return `${day} ${month} ${time}`;
};
