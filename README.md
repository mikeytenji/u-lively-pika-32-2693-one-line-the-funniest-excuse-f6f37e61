# One Line: The Funniest Excuse for Being Late to Work

[![Competition](https://make.fun/badge/u-lively-pika-32-2693-one-line-the-funniest-excuse-f6f37e61.svg)](https://make.fun/bounty/u-lively-pika-32-2693-one-line-the-funniest-excuse-f6f37e61)

[![Rank](https://make.fun/badge/u-lively-pika-32-2693-one-line-the-funniest-excuse-f6f37e61/mikeytenji/u-lively-pika-32-2693-one-line-the-funniest-excuse-f6f37e61/rank.svg)](https://make.fun/bounty/u-lively-pika-32-2693-one-line-the-funniest-excuse-f6f37e61)

[![Reward](https://make.fun/badge/u-lively-pika-32-2693-one-line-the-funniest-excuse-f6f37e61/mikeytenji/u-lively-pika-32-2693-one-line-the-funniest-excuse-f6f37e61/reward.svg)](https://make.fun/bounty/u-lively-pika-32-2693-one-line-the-funniest-excuse-f6f37e61)

## LateLegend

LateLegend: walk in late, leave forgiven. One tap turns traffic, trains, and chaos into a boss-ready excuse your manager laughs at instead of logging. Pick from 2,000+ lines by disaster and tone — sheepish, bold, absurd — run it through the boss-safe filter (funny, never fired), and copy it into chat, email, or standup; the app never repeats a line. The sample in this entry sends a bus driver on a shortcut through a wedding, leaving the narrator in the photos and legally a cousin: a specific little scene with the punch word last, absurd enough to forgive and safe enough to say out loud.

## How main.ts vets the entry

Before anything is written, `main.ts` checks the assembled text end to end: total length between 1 and 500 characters, exactly six lines, the first line opening with LateLegend and the last with Download, exactly three feature lines starting with "- " as lines three to five, the quoted sample excuse on the second line staying within 160 characters, no control characters, no double spaces, and no stray spaces at the edges of any line. If any check fails, the script throws and writes nothing.

## Run it

```sh
MAKEFUN_OUTPUT_DIR=./out node main.ts
```

This writes `entry.txt` into `./out` (a relative output folder is resolved from the current directory, an absolute path is used as given, and the folder is created when missing; without the variable it defaults to `/output`) and prints a short character summary.
