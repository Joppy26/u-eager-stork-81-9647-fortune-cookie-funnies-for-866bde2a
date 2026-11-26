import { mkdirSync, writeFileSync } from "node:fs";
const LINE = "Your code will work on the first try. Nobody will believe you, least of all you.";
mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");
