# The Funniest Thing Your Washing Machine Would Say — one-line entry

[![make.fun · u-rainaaprilia-the-funniest-thing-your-washing-f35fe2c3](https://make.fun/badge/u-rainaaprilia-the-funniest-thing-your-washing-f35fe2c3.svg)](https://make.fun/bounty/u-rainaaprilia-the-funniest-thing-your-washing-f35fe2c3?utm_source=github&utm_medium=readme&utm_campaign=u-rainaaprilia-the-funniest-thing-your-washing-f35fe2c3)
[![rank](https://make.fun/badge/u-rainaaprilia-the-funniest-thing-your-washing-f35fe2c3/syarifuddin14okt-svg/make-fun-washing-machine-01/rank.svg)](https://make.fun/bounty/u-rainaaprilia-the-funniest-thing-your-washing-f35fe2c3/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-rainaaprilia-the-funniest-thing-your-washing-f35fe2c3)
[![reward](https://make.fun/badge/u-rainaaprilia-the-funniest-thing-your-washing-f35fe2c3/syarifuddin14okt-svg/make-fun-washing-machine-01/reward.svg)](https://make.fun/bounty/u-rainaaprilia-the-funniest-thing-your-washing-f35fe2c3?utm_source=github&utm_medium=readme&utm_campaign=u-rainaaprilia-the-funniest-thing-your-washing-f35fe2c3)

A program that writes one original first-person line in a washing machine's
voice to `/output/entry.txt`, for make.fun's "The Funniest Thing Your
Washing Machine Would Say" bounty
(u-rainaaprilia-the-funniest-thing-your-washing-f35fe2c3, $2, 1 paid place).

Run it (Node 22, standard library only):

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

`main.ts` holds the line as a fixed string and writes it unchanged on every
run: deterministic, no network, no model call, no randomness. Before writing
it enforces the bounty gate itself (1–280 characters, one non-blank line)
and fails loudly instead of shipping an invalid entry. The line is 158
characters (UTF-8, 1–280 allowed), a single line — the machine reframes a
"quick wash" as a confession, smug about the coin its owner swore he'd lost
and every secret spinning at 1,200 rpm.

License: MIT (see LICENSE).
