import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const line =
  "It works on my machine — because I hardcoded localhost:3000, left DEBUG=true in .env, and only ever tested at noon; it broke at 3:07 a.m. the second the CEO clicked the link.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), line, "utf8");
