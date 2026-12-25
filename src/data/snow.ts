/** Sample figures for one imagined morning and one imagined season. They match the numbers on the home page. */
export const report = {
  time: "07:40 JST",
  newSnow: 48,
  base: 312,
  temperature: "-9°C",
};

export const stations = [
  { name: "Top station", height: 1840, depth: 312, day: 48, three: 86, temp: -9, wind: "38 km/h NW", surface: "Wind packed on powder" },
  { name: "Mid station", height: 1400, depth: 245, day: 41, three: 74, temp: -7, wind: "14 km/h NW", surface: "Deep powder" },
  { name: "Village base", height: 760, depth: 128, day: 26, three: 49, temp: -3, wind: "4 km/h N", surface: "Fresh on groomed" },
];

export type Week = { label: string; snow: number; depth: number };

/** Snowfall in the week and depth at the top station at its end, both in centimetres. The snowfall adds up to 1,100. */
export const season: Week[] = [
  { label: "1 Dec", snow: 45, depth: 35 },
  { label: "8 Dec", snow: 70, depth: 80 },
  { label: "15 Dec", snow: 85, depth: 130 },
  { label: "22 Dec", snow: 95, depth: 178 },
  { label: "29 Dec", snow: 110, depth: 232 },
  { label: "5 Jan", snow: 105, depth: 275 },
  { label: "12 Jan", snow: 90, depth: 312 },
  { label: "19 Jan", snow: 85, depth: 334 },
  { label: "26 Jan", snow: 80, depth: 352 },
  { label: "2 Feb", snow: 75, depth: 368 },
  { label: "9 Feb", snow: 65, depth: 380 },
  { label: "16 Feb", snow: 55, depth: 388 },
  { label: "23 Feb", snow: 45, depth: 390 },
  { label: "2 Mar", snow: 35, depth: 382 },
  { label: "9 Mar", snow: 25, depth: 364 },
  { label: "16 Mar", snow: 15, depth: 338 },
  { label: "23 Mar", snow: 12, depth: 306 },
  { label: "30 Mar", snow: 8, depth: 270 },
];

export const outlook = [
  { day: "Today", sky: "Snow easing by noon", top: -9, base: -3, snow: "5 to 10 cm" },
  { day: "Tomorrow", sky: "Blue sky, light wind", top: -11, base: -4, snow: "0 cm" },
  { day: "In two days", sky: "Cloud from the west", top: -8, base: -2, snow: "0 to 3 cm" },
  { day: "In three days", sky: "Heavy snow at night", top: -10, base: -4, snow: "25 to 40 cm" },
];
