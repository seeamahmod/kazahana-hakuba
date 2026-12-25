import { useState, type FormEvent } from "react";
import { useNavigate } from "react-router-dom";
import { addDays } from "../lib/dates";
import { stayProblem } from "../lib/stay";
import { useStay } from "../lib/useStay";
import { DateField } from "./DateField";
import { GuestsField } from "./GuestsField";
import { Kazahana } from "./Kazahana";
import { Button, Eyebrow } from "./ui";

export function BookingCard() {
  const navigate = useNavigate();
  const stay = useStay();
  const [error, setError] = useState<string | null>(null);

  const submit = (e: FormEvent) => {
    e.preventDefault();
    const problem = stayProblem(stay.from, stay.to, stay.today);
    setError(problem);
    if (!problem) navigate(`/book?from=${stay.from}&to=${stay.to}&adults=${stay.guests.adults}&children=${stay.guests.children}`);
  };

  return (
    <div data-reveal className="relative">
      <Kazahana className="-top-24 left-0 h-[calc(100%+6rem)] w-full" flakes={8} />
      <div data-ledge className="grid items-center gap-10 rounded-tile bg-shu p-6 sm:p-10 lg:grid-cols-[minmax(0,1fr)_27.5rem] lg:gap-16 lg:p-16">
        <div className="flex flex-col gap-6">
          <Eyebrow mark="bg-white">Book direct</Eyebrow>
          <h2 className="t-cta max-w-142">First tracks are waiting in Hakuba</h2>
          <p className="t-intro max-w-142 text-white/88">Book three nights or more before 31 December and your first day pass is on us.</p>
        </div>
        <form noValidate onSubmit={submit} className="flex flex-col gap-4 lg:self-end">
          <div className="grid grid-cols-2 gap-3 sm:gap-4">
            <DateField label="Check in" value={stay.from} onChange={stay.setFrom} min={stay.today} other={stay.to} />
            <DateField label="Check out" value={stay.to} onChange={stay.setTo} min={addDays(stay.from, 1)} other={stay.from} align="right" />
          </div>
          <GuestsField value={stay.guests} onChange={stay.setGuests} />
          <Button type="submit" className="mt-0">
            Check availability
          </Button>
          <p role="alert" className="font-medium empty:hidden">
            {error}
          </p>
        </form>
      </div>
    </div>
  );
}
