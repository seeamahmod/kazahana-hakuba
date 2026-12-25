/** Home page cards, copy from the design. */
export const passCards = [
  { name: "Day pass", price: "¥7,800", unit: "per adult, per day", points: ["All 14 lifts and 36 runs", "Night skiing until 21:00", "Free shuttle in the valley"], cta: "Buy a day pass", to: "/lift-passes?pass=resort#calculator" },
  { name: "5 day valley pass", badge: "Most booked", price: "¥36,000", unit: "per adult, any 5 of 7 days", points: ["All Hakuba Valley resorts", "Priority gondola line", "Free ski locker at the base"], cta: "Buy the valley pass", to: "/lift-passes?pass=valley#calculator" },
  { name: "Stay and ski week", price: "¥298,000", unit: "2 adults, 6 nights", points: ["Tatami suite with breakfast", "2 valley passes and rentals", "Two kaiseki dinners"], cta: "Plan this package", to: "/packages#stay-and-ski-week" },
];

/** Resort pass price by number of days, index 0 is one day. */
export const resortPass = {
  adult: [7800, 15000, 21900, 28400, 34500, 40200, 45500],
  child: [4200, 8000, 11700, 15100, 18300, 21300, 24000],
};
/** Any 5 days within 7. */
export const valleyPass = { adult: 36000, child: 20000, days: 5 };

export const maxDays = 7;
export type PassType = "resort" | "valley";
export type Party = { days: number; adults: number; children: number; small: number };

export function passTotal(type: PassType, { days, adults, children }: Party) {
  const resort = (n: number, who: "adult" | "child") => (n > 0 ? resortPass[who][n - 1] : 0);
  const each = (who: "adult" | "child") => (type === "resort" ? resort(days, who) : valleyPass[who] + resort(days - valleyPass.days, who));
  return { adult: each("adult"), child: each("child"), total: adults * each("adult") + children * each("child") };
}

export const passRules: [string, string][] = [
  ["Age", "Adult from 13, child from 6 to 12. Under 6 skis free with an adult."],
  ["Night skiing", "Included in every pass, on the four lit runs of the Sakka face."],
  ["Weather", "If fewer than half of our lifts open, the day does not count and you ski another one free."],
  ["Lost card", "We block it and print a new one for ¥1,000."],
  ["Changes", "Free until 17:00 the evening before your first ski day."],
];
