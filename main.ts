import { mkdirSync, writeFileSync } from "node:fs";
const LINE = "You will find the bug in five minutes and spend the next four hours convincing everyone it was a feature.";
mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");
