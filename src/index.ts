export function formatDate(date: Date): string {
  return date.toISOString().split("T")[0];
}

export function parseDate(str: string): Date {
  const date = new Date(str + "T00:00:00Z");
  if (isNaN(date.getTime())) {
    throw new Error(`Invalid date string: ${str}`);
  }
  return date;
}
