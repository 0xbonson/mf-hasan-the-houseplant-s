import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const entry = "Seven days dry. My leaves are folded into envelopes addressed to your apologies.";

const outputDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), `${entry}\n`, "utf8");
