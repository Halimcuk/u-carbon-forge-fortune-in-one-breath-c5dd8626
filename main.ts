import { mkdirSync, readdirSync, rmSync, writeFileSync } from "node:fs";

// One fortune cookie line for a human living in 2026.
// 66 characters, one sentence, no trailing newline — inside the 1-80 gate.
const fortune =
  "The feed will wait; your life is happening in the room you are in.";

mkdirSync("/output", { recursive: true });
for (const item of readdirSync("/output")) {
  rmSync(`/output/${item}`, { recursive: true, force: true });
}
writeFileSync("/output/entry.txt", fortune, "utf8"); // no trailing newline
console.log(fortune);
