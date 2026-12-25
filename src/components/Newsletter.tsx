import { useId, useRef, useState, type FormEvent } from "react";
import { emailHint, isEmail } from "../lib/format";
import { MailIcon } from "./icons";
import { Button } from "./ui";

export function Newsletter() {
  const id = useId();
  const input = useRef<HTMLInputElement>(null);
  const [email, setEmail] = useState("");
  const [error, setError] = useState("");
  const [done, setDone] = useState(false);

  const submit = (e: FormEvent) => {
    e.preventDefault();
    if (!isEmail(email)) {
      setError(emailHint);
      input.current?.focus();
      return;
    }
    setError("");
    setDone(true);
  };

  if (done)
    return (
      <div role="status" className="flex max-w-96 flex-col gap-1 border-l-2 border-shu pl-4">
        <p className="font-semibold">Good choice. You would hear from us at 20 cm.</p>
        <p className="t-small text-mist">Demo form: nothing was sent and nothing was stored.</p>
        <button type="button" onClick={() => { setDone(false); setEmail(""); }} className="flex min-h-11 items-center self-start text-sm font-medium text-mist underline underline-offset-4 hover:text-white">
          Use another address
        </button>
      </div>
    );

  return (
    <form noValidate onSubmit={submit} className="max-w-96">
      <div className="flex gap-2">
        <label htmlFor={id} className={`flex h-13 min-w-0 grow items-center gap-2.5 rounded-chip border px-4 transition-colors duration-300 focus-within:border-white ${error ? "border-[#ee9584]" : "border-ridge"}`}>
          <MailIcon size={20} className="shrink-0 text-steel" />
          <span className="sr-only">Your email for snow alerts</span>
          <input
            ref={input}
            id={id}
            type="email"
            autoComplete="email"
            placeholder="Your email for snow alerts"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            aria-invalid={Boolean(error)}
            aria-describedby={`${id}-note`}
            className="h-11 w-full min-w-0 bg-transparent text-white outline-none [--field-bg:var(--color-ink)] [--field-ink:#fff] placeholder:text-steel"
          />
        </label>
        <Button type="submit" tone="shu" arrow={false}>
          Join
        </Button>
      </div>
      <p id={`${id}-note`} role="alert" className="t-small pt-2 text-[#ee9584] empty:hidden">
        {error}
      </p>
    </form>
  );
}
