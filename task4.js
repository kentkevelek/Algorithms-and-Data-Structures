const fs = require("fs");
let callCount = 0;

function G(n, p, q) {
  callCount += 1;
  if (n === 0) return p;
  if (n === 1) return q;
  return G(n - 1, p, q) + G(n - 2, p, q);
}
nod
let fastCalls = 0;
function GFast(n, a, b) {              // a = G(k), b = G(k+1)
  fastCalls += 1;
  if (n === 0) return a;
  return GFast(n - 1, b, a + b);
}

const tokens = fs.readFileSync(0, "utf8").trim().split(/\s+/).filter(Boolean);
if (tokens.length !== 3 || !tokens.every((t) => /^-?\d+$/.test(t))) {
  console.error("Enter three integers: p q n");
  process.exit(1);
}
const [p, q, n] = tokens.map(Number);
if (n < 0) { console.error("n must be non-negative."); process.exit(1); }
if (n > 40) { console.error("n is too big for the slow version (exponential time). Use n <= 40."); process.exit(1); }

callCount = 0;
console.log(G(n, p, q), `(calls: ${callCount})`);
fastCalls = 0;
console.log("fast:", GFast(n, p, q), `(calls: ${fastCalls})`);

console.log("\nG(20), p=0 q=1:", G(20, 0, 1));
console.log("G(20), p=2 q=5:", G(20, 2, 5));
console.log("\nCalls:");
for (const k of [5, 10, 15, 20]) {
  callCount = 0;
  G(k, 0, 1);
  console.log(`n=${k}: ${callCount}`);
}