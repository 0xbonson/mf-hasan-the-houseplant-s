import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const entry = "Day seven: my soil asked the carpet for custody.";

const outputDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), `${entry}\n`, "utf8");
