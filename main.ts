import { mkdirSync, writeFileSync } from "node:fs";

const entry =
  "After nine snoozes, one flight into the wall, and a battery at 2%, my therapist said ringing at 7 a.m. was just enabling you.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", entry, "utf8");
