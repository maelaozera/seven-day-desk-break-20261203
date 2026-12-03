// Seven-Day Desk-Break Plan — make.fun entry
// u-kiencx-seven-day-desk-break-plan-ca8b5309
//
// Writes the plan text to /output/entry.txt. The gate requires UTF-8 text
// of 1 to 1000 characters, so the plan is kept short and exact: one routine
// per day, five minutes or less, no equipment, with stretches, eye rest,
// posture work and a breathing reset every day.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The plan itself. Each day names the exact moves, how long to hold or
// repeat them, and when in the workday to do them. Every movement is gentle,
// seated or standing at the desk, with no risky positions and nothing that
// needs supervision. Times are mid-morning or late morning, when desk strain
// first builds up.
const PLAN = [
  "Seven-Day Desk-Break Plan — 5 min a day, no equipment. Move gently; stop if it hurts.",
  "Day 1, 10:30 — Neck tilts: ear to shoulder, hold 5 sec x3 each side. Far gaze 20 sec. Blades back 5 x 5 sec. Breathe in 4, out 6, x4.",
  "Day 2, 10:30 — Shoulder rolls 5 each way; arm circles 5 each way. Blink x10. Blades back 5 x 5 sec. Breathe in 4, out 6, x4.",
  "Day 3, 11:00 — Chest: clasp hands behind back, lift 20 sec. Far gaze 20 sec. Sit tall, chin level. Breathe in 4, out 6, x4.",
  "Day 4, 10:30 — Wrist circles x5 each way; finger spreads 5 x 5 sec. Eyes shut 20 sec. Feet flat, knees 90 deg. Breathe in 4, out 6, x4.",
  "Day 5, 11:00 — Seated march 10 each leg; ankle circles x5. Far gaze 20 sec. Sit tall, weight even. Breathe in 4, out 6, x4.",
  "Day 6, 10:30 — Stand: calf raises x10; side bends x3 each side. Far then near x3. Stand tall, shoulders down. Breathe in 4, out 6, x4.",
  "Day 7, 10:00 — Neck tilts x3 each side; shoulder rolls x5 each way. Far gaze 20 sec. Head over hips, sit tall. Breathe in 4, out 6, x4.",
].join("\n");

const outDir = "/output";
const outPath = join(outDir, "entry.txt");

mkdirSync(outDir, { recursive: true });
writeFileSync(outPath, PLAN, "utf8");

console.log(`Wrote ${PLAN.length} characters to ${outPath}`);
