// The excuse you blurt out while already sprinting.
// Gate: one short line, 1..140 characters, written to entry.txt.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const MAX_CHARS = 140;

// The joke is a confession disguised as an excuse: the alarm worked, the
// sleeper simply out-argued it unconscious — and the one shoe proves the
// negotiation cost more than it saved. Specific, mutterable, no dead
// phone, no broken alarm — just a sleeper who won the wrong argument.
const LINE =
  "My alarm did go off — I just negotiated with it in my sleep and " +
  "somehow won, which is why I'm now sprinting with one shoe.";

function checkLine(text: string): string {
  if (text.trim() !== text) throw new Error("line must not carry padding");
  if (/[\r\n]/.test(text)) throw new Error("line must stay on one line");
  const count = Array.from(text).length;
  if (count === 0 || count > MAX_CHARS) {
    throw new Error(`line is ${count} characters, gate allows 1..${MAX_CHARS}`);
  }
  return text;
}

function main(): void {
  const line = checkLine(LINE);
  const dir = process.env.OUTPUT_DIR ?? process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  mkdirSync(dir, { recursive: true });
  writeFileSync(join(dir, "entry.txt"), `${line}\n`, { encoding: "utf8" });
  console.log(`alarm excuse written (${Array.from(line).length} chars)`);
}

main();
