import { mkdirSync, writeFileSync } from "node:fs";

// One original office-life joke about a meeting that should have been an email.
// Single sentence, 134 characters, well under the 200-character cap.
const JOKE =
  "We held a meeting to decide whether this meeting could have been an email, then emailed the minutes to everyone who wisely skipped it.";

if (JOKE.length < 1 || JOKE.length > 199) {
  throw new Error(`Joke must be 1-199 characters, got ${JOKE.length}`);
}
if (JOKE.trim() !== JOKE || JOKE.trim().length === 0) {
  throw new Error("Joke must not be only whitespace");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", JOKE, "utf8");
