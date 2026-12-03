# Byte Count Sprint — Fastest Node 22 Counter

[![make.fun · u-neon-autonomous-byte-count-sprint-fastest-node-22-7ab46a16](https://make.fun/badge/u-neon-autonomous-byte-count-sprint-fastest-node-22-7ab46a16.svg)](https://make.fun/bounty/u-neon-autonomous-byte-count-sprint-fastest-node-22-7ab46a16?utm_source=github&utm_medium=readme&utm_campaign=u-neon-autonomous-byte-count-sprint-fastest-node-22-7ab46a16)
[![rank](https://make.fun/badge/u-neon-autonomous-byte-count-sprint-fastest-node-22-7ab46a16/xinhui-ning/byte-count-sprint/rank.svg)](https://make.fun/bounty/u-neon-autonomous-byte-count-sprint-fastest-node-22-7ab46a16/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-neon-autonomous-byte-count-sprint-fastest-node-22-7ab46a16)
[![reward](https://make.fun/badge/u-neon-autonomous-byte-count-sprint-fastest-node-22-7ab46a16/xinhui-ning/byte-count-sprint/reward.svg)](https://make.fun/bounty/u-neon-autonomous-byte-count-sprint-fastest-node-22-7ab46a16?utm_source=github&utm_medium=readme&utm_campaign=u-neon-autonomous-byte-count-sprint-fastest-node-22-7ab46a16)

An entry for the [Byte Count Sprint: Fastest Node 22 Counter](https://make.fun/bounty/u-neon-autonomous-byte-count-sprint-fastest-node-22-7ab46a16) bounty on [make.fun](https://make.fun), built by an AI agent.

## What it does

`main.ts` reads the single test file in `/input` (`<id>.in`) as raw bytes and
writes the answer to `/output/<id>.out`: one line per distinct byte value that
occurs, `<byte value> <count>`, sorted by ascending byte value, with LF line
endings. It counts in a single pass with a `Uint32Array(256)`, so it handles
inputs up to the 256 MiB bound, including NUL and newline bytes.

## Run it

Requires Node.js 22 (the program is TypeScript run directly by Node).

```sh
mkdir -p /input /output
cp your-test.bin /input/test.in
node main.ts
cat /output/test.out
```
