import { addDays, nightsBetween, parts } from "./dates";

export type Guests = { adults: number; children: number };

export const guestsLabel = ({ adults, children }: Guests) => {
  const a = `${adults} ${adults === 1 ? "adult" : "adults"}`;
  return children ? `${a}, ${children} ${children === 1 ? "child" : "children"}` : a;
};

/** The dates shown in the design. Once they are in the past the form moves on by itself. */
export const defaultStay = { from: "2027-01-14", to: "2027-01-20" };

type Season = "winter" | "summer";

/** Which season a night belongs to: winter 12 December to 6 April, summer 1 June to 31 October. */
export function seasonOf(night: string): Season | null {
  const { month, day } = parts(night);
  const md = (month + 1) * 100 + day;
  if (md >= 1212 || md <= 406) return "winter";
  return md >= 601 && md <= 1031 ? "summer" : null;
}

export function stayProblem(from: string, to: string, today: string | null) {
  if (today && from < today) return "Check in cannot be in the past.";
  const nights = nightsBetween(from, to);
  if (nights < 1) return "Check out has to be after check in.";
  if (nights > 21) return "For more than 21 nights, please ask our concierge.";
  for (let i = 0; i < nights; i++) if (!seasonOf(addDays(from, i))) return "We are closed from 7 April to 31 May and from 1 November to 11 December.";
  return null;
}
