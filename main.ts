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
const len = data.length;
const unrolledEnd = len - (len % 4);
for (let i = 0; i < unrolledEnd; i += 4) {
  counts[data[i]]++;
  counts[data[i + 1]]++;
  counts[data[i + 2]]++;
  counts[data[i + 3]]++;
}
for (let i = unrolledEnd; i < len; i++) {
  counts[data[i]]++;
}

// Build the answer in a preallocated buffer: a line is at most
// "255 4294967295\n" = 15 bytes, and there are at most 256 lines.
const outBuf = Buffer.alloc(256 * 15);
let pos = 0;
function writeUint(n: number): void {
  // Write n's decimal digits into outBuf at pos, advancing pos.
  let digits = 1;
  for (let t = n; t >= 10; t = (t / 10) | 0) digits++;
  let end = pos + digits;
  pos = end;
  while (end > pos - digits) {
    end--;
    outBuf[end] = 48 + (n % 10);
    n = (n / 10) | 0;
  }
}
for (let v = 0; v < 256; v++) {
  const n = counts[v];
  if (n === 0) continue;
  writeUint(v);
  outBuf[pos++] = 32; // space
  writeUint(n);
  outBuf[pos++] = 10; // LF
}

fs.mkdirSync(outputDir, { recursive: true });
fs.writeFileSync(
  path.join(outputDir, inName.replace(/\.in$/, ".out")),
  outBuf.subarray(0, pos),
);
