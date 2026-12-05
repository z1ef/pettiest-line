import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The pettiest thing a piece of software has ever done to a person:
// the password-reset link it emailed me had already expired by the time
// its own email arrived. One line, nothing else.
const LINE =
  "The 'forgot password' link emailed me a reset link that expired before the email arrived.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
// Write the line with no trailing newline: the gate reads the line as-is.
writeFileSync(join(outDir, "entry.txt"), LINE, { encoding: "utf8" });
process.stdout.write(LINE + "\n");
