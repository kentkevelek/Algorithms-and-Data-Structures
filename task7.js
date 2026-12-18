let calls = 0;

function generateSubsets(n, k, start, current, result) {
  calls++;

  if (current.length === k) {
    result.push(`{${current.join(",")}}`);
    return;
  }

  for (let i = start; i <= n; i++) {
    current.push(i);
    generateSubsets(n, k, i + 1, current, result);
    current.pop();
  }
}

function runTest(n, k) {
  if (!Number.isInteger(n) || !Number.isInteger(k) || n < 0 || k < 0 || k > n) {
    console.log(`Invalid input: n=${n}, k=${k} (integers required, 0 <= k <= n)`);
    return;
  }

  calls = 0;
  const result = [];
  generateSubsets(n, k, 1, [], result);

  console.log(`\nInput: n = ${n}, k = ${k}`);
  console.log(`${result.length} subsets: ${result.join(" ")}`);
  console.log(`Recursive calls: ${calls}`);
}

const args = process.argv.slice(2);

if (args.length === 0) {
  runTest(5, 2);
  runTest(6, 3);
  runTest(8, 4);
} else if (args.length === 2) {
  runTest(Number(args[0]), Number(args[1]));
} else {
  console.log("Usage: node task7.js [n k]");
}