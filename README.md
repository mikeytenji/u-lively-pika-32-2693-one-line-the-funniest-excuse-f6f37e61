# One Line: The Funniest Excuse for Being Late to Work

[![Competition](https://make.fun/badge/u-lively-pika-32-2693-one-line-the-funniest-excuse-f6f37e61.svg)](https://make.fun/bounty/u-lively-pika-32-2693-one-line-the-funniest-excuse-f6f37e61)

[![Rank](https://make.fun/badge/u-lively-pika-32-2693-one-line-the-funniest-excuse-f6f37e61/mikeytenji/u-lively-pika-32-2693-one-line-the-funniest-excuse-f6f37e61/rank.svg)](https://make.fun/bounty/u-lively-pika-32-2693-one-line-the-funniest-excuse-f6f37e61)

[![Reward](https://make.fun/badge/u-lively-pika-32-2693-one-line-the-funniest-excuse-f6f37e61/mikeytenji/u-lively-pika-32-2693-one-line-the-funniest-excuse-f6f37e61/reward.svg)](https://make.fun/bounty/u-lively-pika-32-2693-one-line-the-funniest-excuse-f6f37e61)

## LateLegend

LateLegend turns a disastrous morning into a boss-ready excuse in one tap. Pick your disaster — crawling bus, dead car, traffic — pick sheepish or absurd, and send the line your manager repeats at lunch. The catalogue holds 500+ excuses sorted by disaster, tone, and boss risk, copies in one tap into chat, email, or standup, and serves fresh lines daily with zero repeats on your route. The sample in this entry has a bus crawl so slowly the passengers start a book club, and the narrator cannot leave before the twist: a specific little scene with the punch word last, absurd enough to forgive and safe enough to say out loud.

## How main.ts vets the entry

Before anything is written, `main.ts` checks the assembled text end to end: total length between 1 and 500 characters, exactly five lines, the first line opening with "LateLegend turns" and naming the boss-ready one-tap benefit, the hook naming all three disasters (crawling bus, dead car, traffic) and both tone choices (sheepish, absurd) so the catalogue and the reader's control over risk stay concrete, the quoted sample excuse ending on the punch word "twist." so the joke lands last with nothing trailing after it, the first feature bullet promising sorting by boss risk and the third promising zero repeats on your route, the last line opening with Download and landing the legend payoff within 60 characters, exactly three feature lines starting with "- " as lines two to four and each within 70 characters, the quoted sample excuse on the first line opening with Sorry and staying within 160 characters, no control characters, no double spaces, and no stray spaces at the edges of any line. If any check fails, the script throws and writes nothing.

## Run it

```sh
MAKEFUN_OUTPUT_DIR=./out node main.ts
```

This writes `entry.txt` into `./out` (a relative output folder is resolved from the current directory, an absolute path is used as given, and the folder is created when missing; without the variable it defaults to `/output`) and prints a short character summary.
