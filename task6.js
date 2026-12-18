const fs = require("fs");
let moveCount = 0;
let callCount = 0;
let printMoves = true;

function hanoi(n, from, to, via) {
  callCount += 1;
  if (n === 0) return;
  hanoi(n - 1, from, via, to);
  moveCount += 1;
  if (printMoves) console.log(`disk ${n}: ${from} -> ${to}`);
  hanoi(n - 1, via, to, from);
}

const input = fs.readFileSync(0, "utf8").trim();
if (!/^\d+$/.test(input)) {
  console.error("Enter a non-negative integer n.");
  process.exit(1);
}
const n = Number(input);
if (n > 25) {
  console.error("n is too big (2^n moves). Use n <= 25.");
  process.exit(1);
}
if (n > 20) printMoves = false;

hanoi(n, "A", "C", "B");
console.log(moveCount);
console.error("calls:", callCount); 