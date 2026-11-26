import { mkdirSync, writeFileSync } from "node:fs";
// The cookie knows: the bug only behaves while nobody is watching.
const LINE = "A bug you cannot reproduce will fix itself the moment you show it to someone else.";
mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");
