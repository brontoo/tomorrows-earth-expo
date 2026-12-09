export function expoDateTime(value?: string) {
  const date = value?.trim();
  if (
    !date ||
    !/^\d{4}-\d{2}-\d{2}(?:T\d{2}:\d{2}(?::\d{2})?(?:Z|[+-]\d{2}:\d{2}))?$/.test(
      date
    )
  )
    return null;

  const calendarDay = date.slice(0, 10);
  const parsedDay = new Date(`${calendarDay}T00:00:00Z`);
  if (
    !Number.isFinite(parsedDay.getTime()) ||
    parsedDay.toISOString().slice(0, 10) !== calendarDay
  ) {
    return null;
  }
  const iso = date.length === 10 ? `${date}T00:00:00+04:00` : date;
  return Number.isFinite(Date.parse(iso)) ? iso : null;
}

const expoDateFormatter = new Intl.DateTimeFormat("en", {
  dateStyle: "long",
  timeZone: "Asia/Dubai",
});

export function formatExpoDate(value: string) {
  return expoDateFormatter.format(new Date(value));
}
