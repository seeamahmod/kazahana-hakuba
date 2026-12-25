import sizes from "./photo-sizes.json";

export type PhotoName = keyof typeof sizes;

const files = import.meta.glob<string>("../assets/img/*.webp", { eager: true, import: "default", query: "?url" });
const url = (file: string) => files[`../assets/img/${file}.webp`];

/** Object-position for photos whose subject sits off centre, so no frame cuts it. */
const focus: Partial<Record<PhotoName, string>> = { "kids-ski": "50% 42%", robe: "66% 50%", "indoor-bath": "86% 50%" };

export const photo = (name: PhotoName) => ({ focus: focus[name], full: url(name), small: url(`${name}-640`), width: sizes[name][0], height: sizes[name][1] });
