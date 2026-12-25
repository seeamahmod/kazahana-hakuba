import sizes from "./photo-sizes.json";

export type PhotoName = keyof typeof sizes;

const files = import.meta.glob<string>("../assets/img/*.webp", { eager: true, import: "default", query: "?url" });
const url = (file: string) => files[`../assets/img/${file}.webp`];

/** Object-position for photos whose subject sits off centre, so no frame cuts it. */
const focus: Partial<Record<PhotoName, string>> = {
  "kids-ski": "50% 42%",
  crystal: "36% 50%",
  futon: "50% 80%",
  shoji: "50% 80%",
  robe: "66% 50%",
  "indoor-bath": "86% 50%",
  "summit-skier": "57% 50%",
  "first-turns": "50% 40%",
  "powder-line": "52% 50%",
  "long-run": "62% 50%",
  "fir-room": "70% 70%",
  "tea-room": "50% 88%",
  "storehouse-room": "50% 92%",
  "family-room": "50% 88%",
  "corner-room": "50% 82%",
  "bedside-lamp": "50% 12%",
  "tea-cushions": "50% 88%",
  "snowed-in": "50% 34%",
  "low-table": "50% 85%",
  "guest-kenta": "50% 30%",
  "guest-daniel": "62% 50%",
  "guest-family": "44% 60%",
  "guest-camila": "50% 34%",
  "guest-lukas": "50% 0%",
  "guest-maya": "50% 14%",
  "guest-etienne": "40% 36%",
};

export const photo = (name: PhotoName) => ({ focus: focus[name], full: url(name), small: url(`${name}-640`), width: sizes[name][0], height: sizes[name][1] });
