import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// Revision: dropped the familiar middle-management/sync framing for a fresher
// group-chat image, tightened to an everyone/nobody contrast, and moved the
// punch to the end — you pay by the token for all that agreeing.
const line =
  "AI agents are just group chats with API keys: everyone agrees on the plan, nobody starts the task, and you pay by the token.";

if (!line.trim()) throw new Error("entry must not be blank");
if (/[\r\n]/.test(line)) throw new Error("entry must be a single line");
if (line.length > 160) throw new Error(`entry too long: ${line.length} > 160`);

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), line, "utf8");
console.log(`Wrote entry.txt (${line.length} chars): ${line}`);
