import sizes from "./photo-sizes.json";

export type PhotoName = keyof typeof sizes;

const files = import.meta.glob<string>("../assets/img/*.webp", { eager: true, import: "default", query: "?url" });
const url = (file: string) => files[`../assets/img/${file}.webp`];

export const photo = (name: PhotoName) => ({ full: url(name), small: url(`${name}-640`), width: sizes[name][0], height: sizes[name][1] });
