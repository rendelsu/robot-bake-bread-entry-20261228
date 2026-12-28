// One Image: A Friendly Robot Trying to Bake Bread
// Copies the committed 1024x1024 entry.png to the output directory.
import { copyFileSync, mkdirSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

process.umask(0o022);

const here = dirname(fileURLToPath(import.meta.url));
const outputDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";

mkdirSync(outputDir, { recursive: true, mode: 0o755 });
copyFileSync(join(here, "entry.png"), join(outputDir, "entry.png"));
