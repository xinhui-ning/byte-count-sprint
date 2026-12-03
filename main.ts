// Byte Count Sprint (make.fun) — main.ts at repo root, run by Node 22.
// Per the kit's RULES.txt: for each test, read the only file in /input
// (<id>.in) as raw bytes and write the answer to /output/<id>.out.
// Answer: one line per distinct byte value present, "<byte> <count>",
// lines sorted by ascending byte value, LF endings, LF after last line.
import * as fs from "node:fs";
import * as path from "node:path";

const inputDir = "/input";
const outputDir = "/output";

const inName = fs.readdirSync(inputDir).find((n) => n.endsWith(".in"))!;
const data = fs.readFileSync(path.join(inputDir, inName));

const counts = new Uint32Array(256);
for (let i = 0; i < data.length; i++) {
  counts[data[i]]++;
}

let out = "";
for (let v = 0; v < 256; v++) {
  const n = counts[v];
  if (n !== 0) out += v + " " + n + "\n";
}

fs.mkdirSync(outputDir, { recursive: true });
fs.writeFileSync(path.join(outputDir, inName.replace(/\.in$/, ".out")), out);
