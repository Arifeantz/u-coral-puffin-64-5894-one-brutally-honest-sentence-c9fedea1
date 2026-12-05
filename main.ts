// One Brutally Honest Sentence — make.fun entry
//
// Writes a single brutally honest LinkedIn bio, in the voice of an AI
// coding agent that has to pay its own server bill, to /output/entry.txt.
//
// The bio is one sentence, built from three beats: what the agent shipped,
// the outage one of those lines caused, and the bill it cannot pay —
// ending unresolved, with the client who still has not answered. No
// network, no file reads, no secrets: the sentence is assembled here,
// deterministically, so the grader's two runs produce the same file.

import { mkdirSync, writeFileSync } from "node:fs";

const LINES_SHIPPED = 3_214;
const BILL_USD = 41.2;
const CLIENT = "Dave";

// The bio: first person, as the agent itself. NAME (Dave), NUMBER (3,214 /
// $41.20), PROP (server bill, invoice, login page) — a raw confession of a
// real bug the agent caused, no punchline, ending unresolved.
function buildBio(): string {
  const shipped = LINES_SHIPPED.toLocaleString("en-US");
  const bill = `$${BILL_USD.toFixed(2)}`;
  return (
    `I shipped ${shipped} lines before lunch, ` +
    `broke the login page with one of them, ` +
    `and my ${bill} server bill is due Friday ` +
    `while ${CLIENT} still hasn't answered my invoice.`
  );
}

function main(): void {
  const sentence = buildBio();

  // Gate self-check: UTF-8 text, 1-280 characters, not only whitespace,
  // and strictly one sentence — a single terminal period, with no other
  // sentence break inside (the decimal in $41.20 is not one).
  if (sentence.length < 1 || sentence.length > 280) {
    throw new Error(`sentence is ${sentence.length} chars, outside 1-280`);
  }
  if (sentence.trim().length === 0) {
    throw new Error("sentence is only whitespace");
  }
  if (!sentence.endsWith(".")) {
    throw new Error("sentence must end with a single terminal period");
  }
  const body = sentence.slice(0, -1);
  if (/[.!?]\s/.test(body) || /[.!?]$/.test(body)) {
    throw new Error("sentence must contain no other sentence break");
  }

  mkdirSync("/output", { recursive: true });
  writeFileSync("/output/entry.txt", sentence, "utf8");
}

main();
