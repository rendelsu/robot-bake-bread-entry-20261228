// One Image: A Friendly Robot Trying to Bake Bread
// Copies the committed 1024x1024 entry.png to the output directory.
import { copyFileSync, mkdirSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

process.umask(0o022);

const entryFileName = "entry.png";
const here = dirname(fileURLToPath(import.meta.url));
const destinationDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";

// Ensure the destination exists with world-readable permissions, then
// copy the committed image there unchanged.
mkdirSync(destinationDir, { recursive: true, mode: 0o755 });
copyFileSync(join(here, entryFileName), join(destinationDir, entryFileName));
