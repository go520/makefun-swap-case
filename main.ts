import { readdirSync, readFileSync, writeFileSync } from "fs";
const { MAKEFUN_INPUT_DIR: a = "/input", MAKEFUN_OUTPUT_DIR: b = "/output" } = process.env;
const n = readdirSync(a)[0], d = readFileSync(a + "/" + n);
for (let i = 0; i < d.length; i++) {
  const c = d[i] | 32;
  if (c > 96 && c < 123) d[i] ^= 32;
}
writeFileSync(b + "/" + n.slice(0, -3) + ".out", d);
