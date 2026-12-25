import { useEffect, useState } from "react";
import { addDays, isIso, nightsBetween } from "./dates";
import { useToday } from "./hooks";
import { defaultStay, seasonOf, type Guests } from "./stay";

type Start = { from?: string | null; to?: string | null; adults?: string | null; children?: string | null };
const clamp = (v: string | null | undefined, min: number, max: number, fallback: number) => (v && /^\d+$/.test(v) ? Math.min(max, Math.max(min, +v)) : fallback);

/** The next day we are open, starting two weeks from today. */
function nextOpenDay(today: string) {
  let day = addDays(today, 14);
  while (!seasonOf(day)) day = addDays(day, 1);
  return day;
}

/** Dates and guests of one stay. Check out always stays after check in, and nothing is ever in the past. */
export function useStay() {
  const today = useToday();
  const [from, setFrom] = useState(defaultStay.from);
  const [to, setTo] = useState(defaultStay.to);
  const [guests, setGuests] = useState<Guests>({ adults: 2, children: 1 });

  useEffect(() => {
    if (!today) return;
    const next = from < today ? nextOpenDay(today) : from;
    if (next !== from) {
      setFrom(next);
      setTo(addDays(next, nightsBetween(defaultStay.from, defaultStay.to)));
    }
    // Only the first look at the calendar can find old default dates.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [today]);

  const changeFrom = (iso: string) => {
    // The length of the stay moves along with its first day.
    setTo(addDays(iso, Math.max(1, nightsBetween(from, to))));
    setFrom(iso);
  };
  const start = (v: Start) => {
    if (isIso(v.from ?? null) && isIso(v.to ?? null) && v.to! > v.from!) {
      setFrom(v.from!);
      setTo(v.to!);
    }
    setGuests({ adults: clamp(v.adults, 1, 6, 2), children: clamp(v.children, 0, 5, v.adults ? 0 : 1) });
  };
  return { today, from, to, guests, setFrom: changeFrom, setTo, setGuests, start };
}
