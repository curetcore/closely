const currency = new Intl.NumberFormat("en-US", {
  style: "currency",
  currency: "USD",
  maximumFractionDigits: 0,
});

const shortDate = new Intl.DateTimeFormat("en-US", {
  month: "short",
  day: "numeric",
  year: "numeric",
  // Dates like "expected close" are stored at UTC midnight; formatting them in the
  // server's local time zone would show the day before.
  timeZone: "UTC",
});

export function formatCents(cents: number): string {
  return currency.format(cents / 100);
}

export function formatDate(date: Date): string {
  return shortDate.format(date);
}

export function contactName(contact: { firstName: string; lastName: string | null }): string {
  return [contact.firstName, contact.lastName].filter(Boolean).join(" ");
}
