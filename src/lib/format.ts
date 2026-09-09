const DEFAULT_LOCALE = 'en-GB';

export function formatDate(
  value: Date | string | number,
  options: Intl.DateTimeFormatOptions = {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
  },
  locale = DEFAULT_LOCALE
): string {
  return new Intl.DateTimeFormat(locale, options).format(new Date(value));
}

export function formatCurrency(
  amount: number,
  currency = 'GBP',
  locale = DEFAULT_LOCALE
): string {
  return new Intl.NumberFormat(locale, { style: 'currency', currency }).format(
    amount
  );
}

export function formatNumber(
  value: number,
  options: Intl.NumberFormatOptions = { notation: 'compact' },
  locale = DEFAULT_LOCALE
): string {
  return new Intl.NumberFormat(locale, options).format(value);
}

export function formatRelativeTime(
  value: Date | string | number,
  locale = DEFAULT_LOCALE
): string {
  const target = new Date(value).getTime();
  const seconds = Math.round((target - Date.now()) / 1000);
  const units: [Intl.RelativeTimeFormatUnit, number][] = [
    ['year', 60 * 60 * 24 * 365],
    ['month', 60 * 60 * 24 * 30],
    ['week', 60 * 60 * 24 * 7],
    ['day', 60 * 60 * 24],
    ['hour', 60 * 60],
    ['minute', 60],
  ];

  const formatter = new Intl.RelativeTimeFormat(locale, { numeric: 'auto' });
  for (const [unit, secondsInUnit] of units) {
    if (Math.abs(seconds) >= secondsInUnit) {
      return formatter.format(Math.round(seconds / secondsInUnit), unit);
    }
  }
  return formatter.format(seconds, 'second');
}

/** Clip a string to `max` characters on a word boundary. */
export function truncate(value: string, max: number): string {
  if (value.length <= max) return value;
  return `${value.slice(0, value.lastIndexOf(' ', max)).trimEnd()}…`;
}
