import { useEffect, useState, type RefObject } from "react";
import { isoFromLocal } from "./dates";

/** Today's date as YYYY-MM-DD, or null until the page is live. */
export function useToday() {
  const [today, setToday] = useState<string | null>(null);
  useEffect(() => setToday(isoFromLocal(new Date())), []);
  return today;
}

/** Closes a popover on Escape or on a press outside, and puts focus back on its button. */
export function useDismiss(open: boolean, box: RefObject<HTMLElement | null>, opener: RefObject<HTMLElement | null>, close: () => void) {
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== "Escape") return;
      close();
      opener.current?.focus();
    };
    const onPress = (e: PointerEvent) => !box.current?.contains(e.target as Node) && close();
    document.addEventListener("keydown", onKey);
    document.addEventListener("pointerdown", onPress);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.removeEventListener("pointerdown", onPress);
    };
  }, [open, box, opener, close]);
}
