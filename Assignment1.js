const fs = require("fs");

const input = fs.readFileSync(0, "utf8").trim();
const tokens = input === "" ? [] : input.split(/\s+/);

if (tokens.length === 0) {
  console.error("Enter a non-negative integer, optionally followed by a base.");
  process.exitCode = 1;
} else if (!/^-?\d+(?: -?\d+)?$/.test(tokens.join(" "))) {
  console.error("Input must be an integer, optionally followed by a base.");
  process.exitCode = 1;
} else {
  const n = BigInt(tokens[0]);
  let callCount = 0;

  function sumDigits(number, base) {
    callCount += 1;
    const absoluteNumber = number < 0n ? -number : number;

    if (absoluteNumber < base) {
      return absoluteNumber;
    }

    return (absoluteNumber % base) + sumDigits(absoluteNumber / base, base);
  }

  if (tokens.length === 1) {
    console.log(sumDigits(n, 10n).toString());
    console.log(sumDigits(n, 2n).toString());
  } else {
    const base = BigInt(tokens[1]);

    if (base < 2n) {
      console.error("The base must be an integer greater than or equal to 2.");
      process.exitCode = 1;
    } else {
      console.log(sumDigits(n, base).toString());
    }
  }
}