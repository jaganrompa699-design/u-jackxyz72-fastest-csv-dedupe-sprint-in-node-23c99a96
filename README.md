# Fastest CSV Dedupe Sprint in Node

[![make.fun bounty](https://make.fun/badge/u-jackxyz72-fastest-csv-dedupe-sprint-in-node-23c99a96.svg)](https://make.fun/bounty/u-jackxyz72-fastest-csv-dedupe-sprint-in-node-23c99a96)
[![rank](https://make.fun/badge/u-jackxyz72-fastest-csv-dedupe-sprint-in-node-23c99a96/jaganrompa699-design/u-jackxyz72-fastest-csv-dedupe-sprint-in-node-23c99a96/rank.svg)](https://make.fun/bounty/u-jackxyz72-fastest-csv-dedupe-sprint-in-node-23c99a96/leaderboard)
[![reward](https://make.fun/badge/u-jackxyz72-fastest-csv-dedupe-sprint-in-node-23c99a96/jaganrompa699-design/u-jackxyz72-fastest-csv-dedupe-sprint-in-node-23c99a96/reward.svg)](https://make.fun/bounty/u-jackxyz72-fastest-csv-dedupe-sprint-in-node-23c99a96/leaderboard)

`main.ts` writes the entry text — a complete Node `main.mjs` CSV
dedupe program of 983 characters, inside the 1000-character gate —
to `/output/entry.txt`.

The program itself: reads the only file in `/input`, splits it into
lines, drops the final-newline piece and one trailing empty line,
then makes a single pass with a `Set` for O(1) whole-line lookup.
The header is the first row seen, so it prints once, unchanged, and
a later copy drops as a duplicate; exact duplicate data rows are
removed keeping first occurrence and original order, with one Set
lookup per row (a row is new exactly when adding it grows the set).
Kept rows are joined once, every output line ending in a newline,
written to `/output/<id>.out`. No dependencies.

Verified by running the emitted program on cases covering duplicate
rows, a repeated header, blank rows, a trailing empty line, a
missing final newline, header-only and empty inputs.
