export type Level = "green" | "blue" | "red" | "black";
export type FaceId = "sakka" | "kita" | "kokusai";

export const levels: { id: Level; label: string; note: string }[] = [
  { id: "green", label: "Green", note: "First turns" },
  { id: "blue", label: "Blue", note: "Easy cruising" },
  { id: "red", label: "Red", note: "Steeper, confident" },
  { id: "black", label: "Black", note: "Steep, ungroomed" },
];

export type Face = { id: FaceId; name: string; kanji: string; reading: string; aspect: string; title: string; text: string; best: string };

export const faces: Face[] = [
  {
    id: "sakka",
    name: "Sakka face",
    kanji: "咲花",
    reading: "Sakka",
    aspect: "South east",
    title: "Wide, groomed and lit at night",
    text: "Fourteen green and blue runs fall straight to the front door of the ryokan. The groomers finish before dawn, so the corduroy is untouched at 08:00. Four of the runs stay lit until 21:00.",
    best: "First days, families, early risers",
  },
  {
    id: "kokusai",
    name: "Kokusai side",
    kanji: "国際",
    reading: "Kokusai",
    aspect: "North east",
    title: "Birch trees and storm days",
    text: "Nine red and black runs with marked glades between the birches. The trees give shape to the slope when cloud comes down, and the shade keeps the snow cold for days.",
    best: "Tree lines, storm days, strong skiers",
  },
  {
    id: "kita",
    name: "Kita face",
    kanji: "北面",
    reading: "Kitamen",
    aspect: "North",
    title: "The top of the ridge",
    text: "Thirteen runs from the 1,840 m top station. On a clear morning the whole wall of the Northern Alps stands across the valley. When the wind gets up, this face closes first.",
    best: "Long descents, views, spring snow",
  },
];

export type Run = {
  no: number;
  name: string;
  meaning: string;
  face: FaceId;
  level: Level;
  /** metres */
  length: number;
  groomed: boolean;
  night: boolean;
  /** Start, end and sideways swing on the 1200 x 720 map */
  line: [number, number, number, number, number];
};

type Row = [name: string, meaning: string, level: Level, length: number, line: Run["line"], extra?: "groomed" | "night"];

const sakka: Row[] = [
  ["Hina", "chick", "green", 300, [905, 608, 890, 668, 6], "groomed"],
  ["Komichi", "small path", "green", 900, [866, 442, 800, 664, -26], "groomed"],
  ["Nakaniwa", "courtyard garden", "green", 700, [880, 480, 846, 668, 14], "groomed"],
  ["Yukimi", "snow viewing", "green", 1400, [932, 262, 838, 470, -38], "groomed"],
  ["Asahi", "morning sun", "green", 1100, [1046, 400, 1110, 662, 34], "groomed"],
  ["Sanpo", "a stroll", "green", 2300, [952, 262, 1136, 560, 62], "groomed"],
  ["Sakka Main", "blossom slope", "blue", 2100, [940, 268, 926, 664, 26], "night"],
  ["Akari", "light", "blue", 1300, [892, 446, 904, 590, 18], "night"],
  ["Tsubaki", "camellia", "blue", 1600, [962, 330, 966, 664, -20], "night"],
  ["Yunohana", "minerals left by a hot spring", "blue", 1200, [1006, 408, 1004, 666, 22], "night"],
  ["Hinata", "sunny spot", "blue", 1500, [980, 300, 1042, 664, 30], "groomed"],
  ["Oka", "hill", "blue", 1000, [1030, 402, 1074, 664, -14], "groomed"],
  ["Kawazoi", "along the river", "blue", 1800, [912, 268, 768, 640, -34], "groomed"],
  ["Tombi", "black kite", "blue", 1700, [968, 274, 1084, 470, -26], "groomed"],
];

const kokusai: Row[] = [
  ["Shirakaba", "white birch", "red", 1400, [286, 262, 300, 652, 34]],
  ["Kitsune", "fox", "red", 1200, [230, 388, 178, 654, -22]],
  ["Kokusai Main", "international slope", "red", 1900, [262, 256, 238, 656, -30], "groomed"],
  ["Mori", "forest", "red", 1100, [330, 392, 372, 652, 24], "groomed"],
  ["Fukuro", "owl", "red", 1300, [312, 288, 424, 640, 26], "groomed"],
  ["Kamoshika", "Japanese serow", "black", 1000, [214, 392, 118, 644, -18]],
  ["Hayashi", "grove", "black", 900, [308, 392, 334, 654, -16]],
  ["Tsurara", "icicle", "black", 800, [246, 276, 152, 470, -20]],
  ["Yamaneko", "wild cat", "black", 1100, [252, 392, 208, 654, 14]],
];

const kita: Row[] = [
  ["Raicho", "rock ptarmigan", "blue", 2600, [640, 116, 796, 430, 22], "groomed"],
  ["Sora", "sky", "blue", 1900, [622, 122, 740, 440, 34], "groomed"],
  ["Kumo", "cloud", "blue", 1700, [592, 118, 404, 420, -6], "groomed"],
  ["Kazahana", "snow in a blue sky", "red", 2200, [610, 126, 640, 634, 40], "groomed"],
  ["Takane", "high peak", "red", 1800, [604, 128, 588, 452, 22]],
  ["Fubuki", "blizzard", "red", 1500, [590, 132, 512, 452, -24]],
  ["Hakugin", "silver snow", "red", 2000, [582, 126, 466, 456, 20], "groomed"],
  ["Iwakage", "shadow of the rock", "red", 1300, [642, 130, 700, 452, -22]],
  ["Nagare", "flow", "red", 1600, [566, 466, 566, 650, -26], "groomed"],
  ["Tanima", "between valleys", "red", 1400, [512, 466, 484, 646, -18]],
  ["Oni", "ogre", "black", 900, [552, 206, 430, 448, 12]],
  ["Kiriishi", "cut stone", "black", 1000, [664, 218, 756, 452, 8]],
  ["Zekkei", "a superb view", "black", 1200, [628, 134, 664, 446, 14]],
];

const build = (face: FaceId, rows: Row[], first: number): Run[] =>
  rows.map(([name, meaning, level, length, line, extra], i) => ({ no: first + i, name, meaning, face, level, length, line, groomed: Boolean(extra), night: extra === "night" }));

export const runs: Run[] = [...build("sakka", sakka, 1), ...build("kokusai", kokusai, 15), ...build("kita", kita, 24)];

export type Lift = {
  name: string;
  face: FaceId;
  type: string;
  /** metres above sea level */
  from: number;
  to: number;
  minutes: number;
  hours: string;
  open: boolean;
  note?: string;
  line: [number, number, number, number];
};

/** 14 lifts that need a pass, plus two free carpets for beginners. Two are closed in the sample report. */
export const lifts: Lift[] = [
  { name: "Sakka Gondola", face: "sakka", type: "8 seat gondola", from: 760, to: 1400, minutes: 8, hours: "08:00 to 16:30", open: true, line: [948, 678, 940, 252] },
  { name: "Sakka Chair", face: "sakka", type: "4 seat chair", from: 760, to: 1120, minutes: 7, hours: "08:00 to 21:00", open: true, note: "Ski in, ski out", line: [872, 674, 880, 438] },
  { name: "Tsubaki Pair", face: "sakka", type: "2 seat chair", from: 780, to: 1160, minutes: 8, hours: "08:30 to 21:00", open: true, line: [1024, 672, 1018, 396] },
  { name: "Hinata Triple", face: "sakka", type: "3 seat chair", from: 900, to: 1180, minutes: 6, hours: "08:30 to 16:30", open: true, line: [1120, 574, 1052, 392] },
  { name: "Yukimi Pair", face: "sakka", type: "2 seat chair", from: 1090, to: 1390, minutes: 6, hours: "08:30 to 16:00", open: true, line: [826, 474, 918, 258] },
  { name: "Hina Carpet", face: "sakka", type: "Magic carpet, free", from: 760, to: 790, minutes: 2, hours: "09:00 to 16:00", open: true, line: [914, 670, 918, 612] },
  { name: "Kodomo Carpet", face: "sakka", type: "Magic carpet, free", from: 760, to: 775, minutes: 1, hours: "09:00 to 16:00", open: true, line: [816, 672, 820, 636] },
  { name: "Kokusai Quad", face: "kokusai", type: "4 seat chair, hood", from: 770, to: 1200, minutes: 7, hours: "08:30 to 16:30", open: true, line: [266, 668, 270, 384] },
  { name: "Shirakaba Triple", face: "kokusai", type: "3 seat chair", from: 1170, to: 1430, minutes: 5, hours: "08:30 to 16:00", open: true, line: [344, 400, 284, 250] },
  { name: "Mori Pair", face: "kokusai", type: "2 seat chair", from: 780, to: 1180, minutes: 9, hours: "08:30 to 16:00", open: true, line: [400, 662, 344, 384] },
  { name: "Kitsune Pair", face: "kokusai", type: "2 seat chair", from: 790, to: 1190, minutes: 9, hours: "09:00 to 16:00", open: true, line: [140, 660, 222, 380] },
  { name: "Kita Gondola", face: "kita", type: "8 seat gondola", from: 770, to: 1300, minutes: 9, hours: "08:00 to 16:00", open: true, line: [612, 664, 604, 446] },
  { name: "Nagare Triple", face: "kita", type: "3 seat chair", from: 780, to: 1240, minutes: 8, hours: "08:30 to 16:00", open: true, line: [524, 662, 536, 458] },
  { name: "Ridge Quad", face: "kita", type: "4 seat chair, hood", from: 1260, to: 1780, minutes: 8, hours: "09:00 to 15:30", open: true, line: [716, 456, 652, 128] },
  { name: "Hakugin Pair", face: "kita", type: "2 seat chair", from: 1250, to: 1720, minutes: 9, hours: "09:00 to 15:30", open: false, note: "Wind hold", line: [452, 460, 572, 140] },
  { name: "Top Station Pair", face: "kita", type: "2 seat chair", from: 1690, to: 1840, minutes: 4, hours: "09:00 to 15:00", open: false, note: "Wind hold", line: [560, 178, 606, 104] },
];

/** Runs of two kilometres and more, as counted on the home page and in the filter of the trail map. */
export const LONG = 2000;

export const levelCount = (level: Level, face?: FaceId) => runs.filter((r) => r.level === level && (!face || r.face === face)).length;
export const liftsOpen = lifts.filter((l) => l.open).length;
