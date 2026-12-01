import readline from "node:readline";

const numbers = {};

readline
  .createInterface(process.stdin)
  .on("line", (line) => {
    numbers[line] = (numbers[line] ?? 0) + 1;
  })
  .on("close", () => {
    const sorted = Object.entries(numbers).sort((a, b) => a[1] - b[1]);
    console.log(sorted[0][0] * +sorted[1][0] * sorted[2][0]);
  });
