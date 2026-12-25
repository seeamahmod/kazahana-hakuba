import { packages, type Package } from "../data/packages";
import { passTotal } from "../data/passes";
import type { Room } from "../data/rooms";
import { addDays, nightsBetween, parts, weekday } from "./dates";
import { seasonOf, type Guests } from "./stay";

/** Peak nights: 26 December to 5 January, and Fridays and Saturdays in February. */
const isPeak = (night: string) => {
  const { month, day } = parts(night);
  return (month === 11 && day >= 26) || (month === 0 && day <= 5) || (month === 1 && [4, 5].includes(weekday(night)));
};
const nightly = (room: Room, night: string) => (seasonOf(night) === "summer" ? room.summer : isPeak(night) ? room.peak : room.rate);

export type Extras = { passes: boolean; dinners: number; shuttle: boolean };
export type Line = { label: string; amount: number };

export const DINNER = 14000;

/** The design promises a free first day pass for three nights or more, booked before 31 December. */
const offerEnds = "2026-12-31";

export function quote(room: Room, from: string, to: string, guests: Guests, extras: Extras, today: string | null): { lines: Line[]; total: number } {
  const nights = nightsBetween(from, to);
  const rates = Array.from({ length: Math.max(0, nights) }, (_, i) => nightly(room, addDays(from, i)));
  const lines: Line[] = [{ label: `${room.name}, ${nights} ${nights === 1 ? "night" : "nights"}`, amount: rates.reduce((a, b) => a + b, 0) }];
  const winter = seasonOf(from) === "winter";
  const days = Math.min(7, Math.max(1, nights - 1));
  const passes = extras.passes && winter;
  if (passes) lines.push({ label: `Kazahana passes, ${days} ${days === 1 ? "day" : "days"}`, amount: passTotal("resort", { days, small: 0, ...guests }).total });
  if (passes && nights >= 3 && today && today < offerEnds) lines.push({ label: "First day pass on us", amount: -passTotal("resort", { days: 1, adults: 1, children: 0, small: 0 }).adult });
  if (extras.dinners) lines.push({ label: `Kaiseki, ${extras.dinners} ${extras.dinners === 1 ? "evening" : "evenings"}, ${guests.adults} ${guests.adults === 1 ? "adult" : "adults"}`, amount: extras.dinners * guests.adults * DINNER });
  return { lines, total: lines.reduce((a, l) => a + l.amount, 0) };
}

/** True while dates, room and guests still are the ones the package price is made for. */
export const fitsPackage = (p: Package, slug: string, from: string, to: string, guests: Guests) =>
  slug === p.room && nightsBetween(from, to) === p.nights && guests.adults === p.guests.adults && guests.children === p.guests.children && from >= p.window[0] && from <= p.window[1] && (p.weekday === undefined || weekday(from) === p.weekday);

export const packageBySlug = (slug: string | null): Package | undefined => packages.find((p) => p.slug === slug);
