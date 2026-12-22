const dateFormat = new Intl.DateTimeFormat("id-ID", {
  day: "numeric", month: "short", year: "numeric", timeZone: "UTC",
});

const shortDateFormat = new Intl.DateTimeFormat("id-ID", {
  day: "numeric", month: "short", year: "2-digit", timeZone: "UTC",
});

export function formatRequestDate(value: string) {
  return dateFormat.format(new Date(value + "T00:00:00Z"));
}

export function formatShortRequestDate(value: string) {
  return shortDateFormat.format(new Date(value + "T00:00:00Z"));
}
