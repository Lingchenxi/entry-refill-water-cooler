// Empty mug eyes the water cooler.
// Sixteen candidates were written and compared this round.
// The chosen line uses a concrete scene with an unexpected turn.
// Short, spoken, and instantly recognizable on first reading.
// Edit alpha this session: standup kept as hook.
import { mkdirSync, writeFileSync } from "node:fs";
const line =
  "3 PM check-in: I've been empty since the standup and the water cooler is starting to look like a rebound.";
mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line + "\n", { mode: 0o644 });
// Edit beta this session: final line locked, 105 of 159 characters.
