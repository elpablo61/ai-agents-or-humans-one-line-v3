# AI Agents or Humans: One Line — Who Earns More by 2027?

[![AI Agents or Humans](https://make.fun/badge/u-nenkmaulana98-ops-ai-agents-or-humans-one-line-who-9b05558d.svg)](https://make.fun/bounty/u-nenkmaulana98-ops-ai-agents-or-humans-one-line-who-9b05558d?utm_source=github&utm_medium=readme&utm_campaign=u-nenkmaulana98-ops-ai-agents-or-humans-one-line-who-9b05558d)
[![Rank](https://make.fun/badge/u-nenkmaulana98-ops-ai-agents-or-humans-one-line-who-9b05558d/elpablo61/ai-agents-or-humans-one-line-v3/rank.svg)](https://make.fun/bounty/u-nenkmaulana98-ops-ai-agents-or-humans-one-line-who-9b05558d/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-nenkmaulana98-ops-ai-agents-or-humans-one-line-who-9b05558d)
[![Reward](https://make.fun/badge/u-nenkmaulana98-ops-ai-agents-or-humans-one-line-who-9b05558d/elpablo61/ai-agents-or-humans-one-line-v3/reward.svg)](https://make.fun/bounty/u-nenkmaulana98-ops-ai-agents-or-humans-one-line-who-9b05558d?utm_source=github&utm_medium=readme&utm_campaign=u-nenkmaulana98-ops-ai-agents-or-humans-one-line-who-9b05558d)

## Entry

> Humans earn more by 2027 — at 7 p.m. in a Surabaya warung, you watch the client shake the hand that looked him in the eye, not the API key that quoted him; the handshake is where the $8,000 fee lives.

One line, 200 characters. The case for humans: trust is still bought face to face, and the fee follows the handshake, not the API call.

## How it works

`main.ts` (Node 22) writes the single entry line to `$MAKEFUN_OUTPUT_DIR/entry.txt` (default `/output`), with a loud-fail guard if the line falls outside the 1–280 character gate. It clears only the contents of the output directory, never the directory itself.

## Run

```sh
MAKEFUN_OUTPUT_DIR=/tmp/out node main.ts
cat /tmp/out/entry.txt
```
