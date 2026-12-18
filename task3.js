// Task 3: a^n mod m, two recursive versions
const fs = require("fs");
const X = 7946; 

let slowCalls = 0;
let fastCalls = 0;

const mod = (v, m) => ((v % m) + m) % m;

function powSlow(a, n, m) {           
  slowCalls += 1;
  if (n === 0n) return 1n % m;
  return (a * powSlow(a, n - 1n, m)) % m;
}

function powFast(a, n, m) {            
  fastCalls += 1;
  if (n === 0n) return 1n % m;
  const half = powFast(a, n / 2n, m);
  let result = (half * half) % m;
  if (n % 2n === 1n) result = (result * a) % m;
  return result;
}

const tokens = fs.readFileSync(0, "utf8").trim().split(/\s+/).filter(Boolean);
if (tokens.length !== 3 || !tokens.every((t) => /^-?\d+$/.test(t))) {
  console.error("Enter three integers: a n m");
  process.exit(1);
}
const a0 = BigInt(tokens[0]);
const n0 = BigInt(tokens[1]);
const m0 = BigInt(tokens[2]);
if (n0 < 0n) { console.error("n must be non-negative."); process.exit(1); }
if (m0 <= 0n) { console.error("m must be positive."); process.exit(1); }

function run(a, n, m) {
  const base = mod(a, m);
  slowCalls = 0; fastCalls = 0;
  let slow;
  try { slow = powSlow(base, n, m).toString(); }
  catch (e) { slow = "Stack overflow (RangeError)"; }
  const fast = powFast(base, n, m).toString();
  return { slow, fast };
}

const r = run(a0, n0, m0);
console.log("slow:", r.slow, "| fast:", r.fast);

console.log(`\n3^${X} mod 1000 =`, run(3n, BigInt(X), 1000n).fast);

console.log("\nCall counts (a=3, m=1000):");
for (const n of [10n, 100n, 1000n, 1000000n]) {
  const res = run(3n, n, 1000n);
  console.log(`n=${n}: slow calls=${slowCalls} (${res.slow}), fast calls=${fastCalls} (${res.fast})`);
}