import { mkdirSync, writeFileSync } from "node:fs";

const entry =
  "The moon enters your house of code review: someone will approve your PR without reading it, and you'll both pretend that's fine.";

if (entry.length < 1 || entry.length > 159) {
  throw new Error(`Horoscope must be 1-159 characters, got ${entry.length}.`);
}

const destinations = ["/output/entry.txt", "output/entry.txt"];

for (const path of destinations) {
  const slash = path.lastIndexOf("/");
  const folder = slash > 0 ? path.slice(0, slash) : ".";
  mkdirSync(folder, { recursive: true });
  writeFileSync(path, `${entry}\n`, "utf8");
}

console.log(entry);
console.log(`Saved ${destinations.length} copies of the horoscope (${entry.length} chars).`);

// Funniest One-Line Programmer Horoscope — make.fun entry, one line.
