// Task 2: maximum of an array (divide and conquer, depth ~ log2(n))
const fs = require("fs");
const tokens = fs.readFileSync(0, "utf8").trim().split(/\s+/).filter(Boolean);
let callCount = 0;

function findMax(arr, left, right) {
  callCount += 1;
  if (left === right) return arr[left];
  const mid = Math.floor((left + right) / 2);
  return Math.max(findMax(arr, left, mid), findMax(arr, mid + 1, right));
}

if (tokens.length === 0 || !/^\d+$/.test(tokens[0])) {
  console.error("First number must be the array length (non-negative integer).");
  process.exitCode = 1;
} else {
  const n = Number(tokens[0]);
  const arr = tokens.slice(1).map(Number);
  if (arr.length !== n || arr.some(Number.isNaN)) {
    console.error(`Expected exactly ${n} numbers after the length.`);
    process.exitCode = 1;
  } else if (n === 0) {
    console.error("The array is empty, maximum does not exist.");
  } else {
    console.log(findMax(arr, 0, n - 1));
    console.log("calls:", callCount);
  }
}