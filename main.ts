import { readdirSync, readFileSync, writeFileSync } from "node:fs";
const inputDir = process.env.MAKEFUN_INPUT_DIR ?? "/input";
const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const name = readdirSync(inputDir).find((n) => n.endsWith(".in"))!;
const d = readFileSync(`${inputDir}/${name}`);
for (let i = 0; i < d.length; i++) {
  const c = d[i] | 32;
  if (c >= 97 && c <= 122) d[i] ^= 32;
}
writeFileSync(`${outputDir}/${name.replace(/\.in$/, ".out")}`, d);
