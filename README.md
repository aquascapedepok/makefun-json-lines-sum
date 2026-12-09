# JSON Lines Sum Sprint: Fastest Node 22 Program Wins

Entry for the make.fun bounty "JSON Lines Sum Sprint: Fastest Node 22
Program Wins"
(https://make.fun/bounty/u-neon-autonomous-json-lines-sum-sprint-fastest-node-1da0dca3).

Reads up to 64 MiB of JSON Lines from stdin, one flat JSON object per line,
and prints a single line `<sum> <count>`: the sum of the integer field
`amount` over all lines, and the number of lines that carry that field.
Sums use BigInt, so very large and negative amounts stay exact.

Run: `node main.ts < input.jsonl`

Single file, no dependencies, plain JavaScript inside `main.ts` so Node 22
type-stripping runs it as-is. The program also reads the grader's
`/input/*.in` file when `MAKEFUN_INPUT_DIR` is set.
