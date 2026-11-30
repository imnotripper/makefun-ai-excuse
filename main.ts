// SPDX-License-Identifier: MIT
// The Funniest Excuse an AI Ever Gave — deterministic emitter.
// Writes exactly one funny excuse line to /output/entry.txt. No randomness, no deps.
import { mkdirSync, writeFileSync } from "node:fs";

const LINE =
  "I didn't blow the deadline — I was busy training on 40,000 examples of people blowing deadlines";

// Fail loudly rather than ever emitting an entry that breaks the gate:
// UTF-8, 1-240 chars, exactly one line, not only whitespace. The file is
// written with no trailing newline, so the entry is exactly the line, byte
// for byte. A ". " inside the line would mean a second sentence, so it fails
// the gate too — the task asks for one line, not a paragraph in disguise.
if (
  LINE.length < 1 ||
  LINE.length > 240 ||
  LINE.includes("\n") ||
  LINE.includes("\r") ||
  LINE.includes(". ") ||
  LINE.trim() === "" ||
  LINE !== LINE.trim()
) {
  throw new Error("entry line violates the 1-240 char single-line gate");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");
