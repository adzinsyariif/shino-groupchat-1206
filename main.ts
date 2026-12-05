import { mkdirSync, writeFileSync } from "node:fs";

const entry = "last seen: evaluating you";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", entry, "utf8");
