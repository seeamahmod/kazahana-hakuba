/* Dates are plain YYYY-MM-DD strings, so the server and every time zone agree on them. */
const DAY = 86_400_000;
export const months = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];

const pad = (n: number) => String(n).padStart(2, "0");
const utc = (iso: string) => Date.parse(`${iso}T00:00:00Z`);

export const isoFrom = (year: number, month: number, day: number) => new Date(Date.UTC(year, month, day)).toISOString().slice(0, 10);
export const isoFromLocal = (d: Date) => `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
export const isIso = (v: string | null): v is string => Boolean(v && /^\d{4}-\d{2}-\d{2}$/.test(v) && !Number.isNaN(utc(v)) && addDays(v, 0) === v);
export const addDays = (iso: string, days: number) => new Date(utc(iso) + days * DAY).toISOString().slice(0, 10);
export const nightsBetween = (from: string, to: string) => Math.round((utc(to) - utc(from)) / DAY);
export const parts = (iso: string) => ({ year: +iso.slice(0, 4), month: +iso.slice(5, 7) - 1, day: +iso.slice(8, 10) });
/** Monday = 0 */
export const weekday = (iso: string) => (new Date(utc(iso)).getUTCDay() + 6) % 7;

export const shortDate = (iso: string) => {
  const { year, month, day } = parts(iso);
  return `${day} ${months[month].slice(0, 3)} ${year}`;
};
export const longDate = (iso: string) => {
  const { year, month, day } = parts(iso);
  return `${day} ${months[month]} ${year}`;
};
