import type { Level } from "../data/mountain";

const colour: Record<Level, string> = { green: "bg-run-green", blue: "bg-run-blue", red: "bg-run-red", black: "bg-run-black" };

export const LevelMark = ({ level, className = "" }: { level: Level; className?: string }) => <span aria-hidden="true" className={`inline-block size-3 shrink-0 ${colour[level]} ${className}`} />;
