const dayInMilliseconds = 24 * 60 * 60 * 1000;

export function addDays(date: Date, days: number) {
  return new Date(date.getTime() + days * dayInMilliseconds);
}

export function differenceInCalendarDays(later: Date, earlier: Date) {
  const laterDate = Date.UTC(later.getFullYear(), later.getMonth(), later.getDate());
  const earlierDate = Date.UTC(earlier.getFullYear(), earlier.getMonth(), earlier.getDate());

  return Math.round((laterDate - earlierDate) / dayInMilliseconds);
}
