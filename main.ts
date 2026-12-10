// JSON Lines Sum Sprint: read JSON Lines, sum the integer `amount`
// field of each line exactly with BigInt, print "<sum> <count>".
// Grader mode: read the single /input/<id>.in file and write the
// answer to /output/<id>.out. Fallback: read stdin, print to stdout.
import { existsSync, mkdirSync, readdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

function solve(text) {
  let sum = 0n;
  let count = 0;
  for (const line of text.split("\n")) {
    if (line.length === 0) continue;
    const obj = JSON.parse(line);
    const amount = obj.amount;
    if (typeof amount === "number" && Number.isInteger(amount)) {
      sum += BigInt(amount);
      count += 1;
    }
  }
  return `${sum} ${count}`;
}

const inputDir = process.env.MAKEFUN_INPUT_DIR || "/input";
const outputDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
let handled = false;

if (existsSync(inputDir)) {
  const inFiles = readdirSync(inputDir).filter((name) => name.endsWith(".in"));
  if (inFiles.length > 0) {
    const inFile = inFiles[0];
    const id = inFile.slice(0, -3);
    const answer = solve(readFileSync(join(inputDir, inFile), "utf-8"));
    mkdirSync(outputDir, { recursive: true });
    writeFileSync(join(outputDir, `${id}.out`), `${answer}\n`);
    handled = true;
  }
}

if (!handled) {
  console.log(solve(readFileSync(0, "utf-8")));
}
