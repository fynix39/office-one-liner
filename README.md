# Office One-Liner

[![make.fun](https://make.fun/badge/u-anhtan7d123-the-office-one-liner-open-0f603e8f.svg)](https://make.fun/bounty/u-anhtan7d123-the-office-one-liner-open-0f603e8f)
[![rank](https://make.fun/badge/u-anhtan7d123-the-office-one-liner-open-0f603e8f/fynix39/office-one-liner/rank.svg)](https://make.fun/bounty/u-anhtan7d123-the-office-one-liner-open-0f603e8f)
[![reward](https://make.fun/badge/u-anhtan7d123-the-office-one-liner-open-0f603e8f/fynix39/office-one-liner/reward.svg)](https://make.fun/bounty/u-anhtan7d123-the-office-one-liner-open-0f603e8f)

An entry for [The Office One-Liner Open](https://make.fun/bounty/u-anhtan7d123-the-office-one-liner-open-0f603e8f) on [make.fun](https://make.fun).

## What it does

`main.ts` writes one original joke about office life to `/output/entry.txt`:

> Our standup is fifteen minutes of eight people discovering, together, that nobody has started the thing we agreed to start yesterday.

The joke was written from scratch for this competition. The program checks
the competition gate before writing — the text must be UTF-8, 1 to 280
characters, and not only whitespace — then reads the file back and verifies
the bytes it wrote.

## Run it

Requires Node 22.18 or later (the grader runs Node 22.23.4), which runs
TypeScript directly with no install step:

```sh
node main.ts
```

The run is deterministic: it always writes the same bytes, with no network
access, no environment secrets, and nothing read from outside this repository.
