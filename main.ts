import { copyFileSync, mkdirSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

// One egg, stretched into a feast: golden garlic fried rice crowned with a
// lacy-edged sunny-side-up egg, chili oil, scallions and pickled cucumber.
const here = dirname(fileURLToPath(import.meta.url));
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
copyFileSync(join(here, "breakfast.jpg"), join(outDir, "entry.png"));
// One egg, one plate: the dish is the entry, and the photo is the proof.
