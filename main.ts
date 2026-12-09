// JSON Lines Sum Sprint: Fastest Node 22 Program Wins.
// Reads up to 64 MiB of JSON Lines (stdin, or the grader's /input/*.in file
// when present), one flat JSON object per line, and prints a single line:
// "<sum> <count>" — sum of the integer field `amount` over all lines, and
// the number of lines that carry that field. Sums use BigInt so very large
// (beyond Number.MAX_SAFE_INTEGER) and negative amounts stay exact.
// Plain JavaScript in a .ts file so Node 22 type-stripping runs it as-is.
import fs from 'node:fs';

function readInput() {
  const dir = process.env.MAKEFUN_INPUT_DIR;
  if (dir) {
    try {
      const names = fs.readdirSync(dir).filter((n) => n.endsWith('.in')).sort();
      if (names.length) return fs.readFileSync(dir + '/' + names[0]);
    } catch {}
  }
  return fs.readFileSync(0);
}

const buf = readInput();
const text = buf.toString('utf8');
let sum = 0n;
let count = 0;
let start = 0;
for (let i = 0; i <= text.length; i++) {
  if (i === text.length || text[i] === '\n') {
    let end = i;
    if (end > start && text[end - 1] === '\r') end--;
    if (end > start) {
      const line = text.slice(start, end);
      // Fast path: find the "amount" key (preceded by { , or space, followed
      // by optional spaces then ':') and read the integer after it.
      let found = false;
      let at = 0;
      while (true) {
        const k = line.indexOf('"amount"', at);
        if (k < 0) break;
        const before = k === 0 ? '{' : line[k - 1];
        if (before !== '{' && before !== ',' && before !== ' ' && before !== '\t') {
          at = k + 8;
          continue;
        }
        let p = k + 8;
        while (p < line.length && (line[p] === ' ' || line[p] === '\t')) p++;
        if (line[p] !== ':') {
          at = k + 8;
          continue;
        }
        p++;
        while (p < line.length && (line[p] === ' ' || line[p] === '\t')) p++;
        let q = p;
        if (line[q] === '-') q++;
        const digits = q;
        while (q < line.length && line[q] >= '0' && line[q] <= '9') q++;
        if (q > digits && (q === line.length || line[q] === ',' || line[q] === '}' || line[q] === ' ' || line[q] === '\t')) {
          sum += BigInt(line.slice(p, q));
          count++;
          found = true;
        }
        break;
      }
      if (!found) {
        // Fallback for unusual shapes (e.g. non-integer amount): parse the
        // line properly rather than guessing.
        try {
          const obj = JSON.parse(line);
          if (obj && typeof obj.amount === 'number' && Number.isInteger(obj.amount)) {
            sum += BigInt(obj.amount);
            count++;
          } else if (obj && typeof obj.amount === 'bigint') {
            sum += obj.amount;
            count++;
          }
        } catch {}
      }
    }
    start = i + 1;
  }
}
process.stdout.write(sum.toString() + ' ' + count + '\n');
