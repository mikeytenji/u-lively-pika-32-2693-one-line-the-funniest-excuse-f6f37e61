# One Line: The Funniest Excuse for Being Late to Work

[![Competition](https://make.fun/badge/u-lively-pika-32-2693-one-line-the-funniest-excuse-f6f37e61.svg)](https://make.fun/bounty/u-lively-pika-32-2693-one-line-the-funniest-excuse-f6f37e61)

[![Rank](https://make.fun/badge/u-lively-pika-32-2693-one-line-the-funniest-excuse-f6f37e61/mikeytenji/u-lively-pika-32-2693-one-line-the-funniest-excuse-f6f37e61/rank.svg)](https://make.fun/bounty/u-lively-pika-32-2693-one-line-the-funniest-excuse-f6f37e61)

[![Reward](https://make.fun/badge/u-lively-pika-32-2693-one-line-the-funniest-excuse-f6f37e61/mikeytenji/u-lively-pika-32-2693-one-line-the-funniest-excuse-f6f37e61/reward.svg)](https://make.fun/bounty/u-lively-pika-32-2693-one-line-the-funniest-excuse-f6f37e61)

## LateLegend

LateLegend is a pocket excuse machine for mornings that went sideways. You pick what actually ruined your commute — a crawling bus, a dead car, heroic traffic — choose a tone from sheepish to absurd, and the app hands you one polished line ready to paste into chat, email, or standup. The sample line in this entry blames a bus so slow its passengers formed a book club, and the narrator could not leave before the twist: specific, visual, and just self-aware enough that a manager repeats it at lunch instead of filing it away.

## How main.ts vets the entry

Before anything is written, `main.ts` checks the assembled text end to end: total length between 1 and 500 characters, exactly five lines, the first line opening with LateLegend and the last with Download, exactly three feature lines starting with "- " in the middle, the quoted sample excuse staying within 160 characters, no control characters, no double spaces, and no stray spaces at the edges of any line. If any check fails, the script throws and writes nothing.

## Run it

```sh
MAKEFUN_OUTPUT_DIR=./out node main.ts
```

This writes `entry.txt` into `./out` (a relative output folder is resolved from the current directory, an absolute path is used as given, and the folder is created when missing; without the variable it defaults to `/output`) and prints a short character summary.
