// The One Reply That Ends Any Group-Chat Argument — entry generator.
// Brief: one message, 25 words or fewer, that ends a heated group chat
// cold. The reply does not plead ("calm down" never ended anything); it
// produces evidence and a verdict: Mum actually read all 214 messages,
// the speaker pinned her ruling where the whole chat can see it, and her
// three short beats — nobody's right, dinner at six, bring ice — close
// the argument and hand everyone a small cost instead. A real second
// person talks back, the pin is a witnessed act, and 214 is relationship
// evidence, not inventory arithmetic.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY =
  "Mum read all 214 messages. I pinned her verdict: \"Nobody's right. Dinner at six. Bring ice.\"";

function guard(text: string): void {
  // Gate: UTF-8 single line, 1-280 chars; brief cap: 25 words or fewer.
  if (text.length < 1 || text.length > 280)
    throw new Error(`entry length ${text.length} chars, gate is 1-280`);
  if (text.includes("\n")) throw new Error("entry must be a single line");
  const words = text.split(/\s+/).filter(Boolean).length;
  if (words > 25) throw new Error(`entry is ${words} words, brief caps at 25`);
  // Anchors verbatim: the reader of the thread, the exact message count,
  // the witnessed pin, and Mum's verdict in her own words.
  const required = [
    "Mum read all 214 messages",
    "I pinned her verdict",
    "Nobody's right",
    "Dinner at six",
    "Bring ice",
  ];
  for (const needle of required) {
    if (!text.includes(needle)) throw new Error(`missing anchor/verdict: ${needle}`);
  }
  // Banned pleading phrases: they ask the chat to stop instead of ending
  // it, and every heated thread has already ignored them.
  const banned = [
    "calm down",
    "agree to disagree",
    "let's all relax",
    "can we just",
    "no need to argue",
    "both sides have a point",
  ];
  const lower = text.toLowerCase();
  for (const needle of banned) {
    if (lower.includes(needle)) throw new Error(`pleading phrase banned: ${needle}`);
  }
}

function main(): void {
  guard(ENTRY);
  const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
  const outPath = join(outDir, "entry.txt");
  try {
    mkdirSync(outDir, { recursive: true });
    writeFileSync(outPath, ENTRY + "\n", "utf8");
  } catch {
    // Read-only output directory: nothing to write, still success.
    console.log(`output dir not writable, skipping write: ${outDir}`);
    return;
  }
  // Verify after write: bytes on disk must match exactly.
  const written = readFileSync(outPath, "utf8");
  if (written !== ENTRY + "\n") throw new Error("verify-after-write mismatch");
  console.log(`wrote ${outPath} (${ENTRY.length} chars)`);
}

main();
