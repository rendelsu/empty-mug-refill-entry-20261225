import { chmodSync, mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

process.umask(0o022);

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";

// The mug has been empty since 11; by 3 pm the pens have moved in.
const ENTRY_TEXT = "hey, it's me, your mug. it's 3 pm, i've been empty since 11, and the pens moved in. i'm a coffee mug, not their landlord. refill me before they unionize.";

mkdirSync(outDir, { recursive: true, mode: 0o755 });
const outFile = join(outDir, "entry.txt");
writeFileSync(outFile, ENTRY_TEXT + "\n", "utf8");
chmodSync(outFile, 0o644);
