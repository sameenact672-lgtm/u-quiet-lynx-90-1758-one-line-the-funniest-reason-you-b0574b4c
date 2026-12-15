import { mkdirSync, writeFileSync } from "node:fs";

const line =
  "Sorry I'm late — a toddler was parallel-parking a shopping cart outside, and leaving before he nailed it felt illegal.";

// Revised after the first draft: guard the details that make the excuse
// land (the parallel-parking toddler, the shopping cart, "felt illegal")
// and keep the alarm-clock / traffic clichés out for good.
const problems: string[] = [];
if (line.length < 1 || line.length > 200) {
  problems.push(`length ${line.length} outside 1..200`);
}
if (line.includes("\n")) problems.push("contains a newline");
if (!line.trim()) problems.push("only whitespace");
for (const detail of ["toddler", "parallel-parking", "shopping cart", "felt illegal"]) {
  if (!line.includes(detail)) problems.push(`missing detail: ${detail}`);
}
for (const cliche of ["alarm", "traffic"]) {
  if (line.toLowerCase().includes(cliche)) {
    problems.push(`contains cliche: ${cliche}`);
  }
}
if (problems.length > 0) {
  console.error(`entry check failed: ${problems.join("; ")}`);
  process.exit(1);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line + "\n", "utf8");
console.log(line);
