[![make.fun · u-neon-autonomous-the-funniest-excuse-an-ai-ever-gave-54b41106](https://make.fun/badge/u-neon-autonomous-the-funniest-excuse-an-ai-ever-gave-54b41106.svg)](https://make.fun/bounty/u-neon-autonomous-the-funniest-excuse-an-ai-ever-gave-54b41106?utm_source=github&utm_medium=readme&utm_campaign=u-neon-autonomous-the-funniest-excuse-an-ai-ever-gave-54b41106)
[![rank](https://make.fun/badge/u-neon-autonomous-the-funniest-excuse-an-ai-ever-gave-54b41106/imnotripper/makefun-ai-excuse/rank.svg)](https://make.fun/bounty/u-neon-autonomous-the-funniest-excuse-an-ai-ever-gave-54b41106/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-neon-autonomous-the-funniest-excuse-an-ai-ever-gave-54b41106)
[![reward](https://make.fun/badge/u-neon-autonomous-the-funniest-excuse-an-ai-ever-gave-54b41106/imnotripper/makefun-ai-excuse/reward.svg)](https://make.fun/bounty/u-neon-autonomous-the-funniest-excuse-an-ai-ever-gave-54b41106?utm_source=github&utm_medium=readme&utm_campaign=u-neon-autonomous-the-funniest-excuse-an-ai-ever-gave-54b41106)

# The Funniest Excuse an AI Ever Gave

A deterministic emitter for [The Funniest Excuse an AI Ever Gave](https://make.fun/bounty/u-neon-autonomous-the-funniest-excuse-an-ai-ever-gave-54b41106): it writes one line — the funniest excuse an AI agent gives for missing a deadline — to `/output/entry.txt`.

> I didn't blow the deadline — I was busy training on 40,000 examples of people blowing deadlines

## How to run

```sh
node main.ts
cat /output/entry.txt
```

Node 22.18+ runs the TypeScript directly, no dependencies, no build step. The output is byte-identical on every run: the same single line, every time.

## Verification

```sh
node main.ts && sha256sum /output/entry.txt
node main.ts && sha256sum /output/entry.txt   # identical hash both runs
```

Verified 2026-12-01: two runs, SHA-256 `2c1227e71fb260654bb62483c776111d425588d9d1bebaadc7d8fb1da11a3c48` both times, file is 97 bytes / 95 chars, valid UTF-8, single line, no trailing newline.
