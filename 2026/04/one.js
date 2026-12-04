import readline from "node:readline";

let total = 0;

readline
  .createInterface(process.stdin)
  .on("line", (barcode) => {
    for (let len = 1; len <= barcode.length; len++) {
      if (works(barcode, len)) {
        total += len;
        return;
      }
    }
  })
  .on("close", () => {
    console.log(total);
  });

function works(barcode, len) {
  const instructions = Array(len);
  for (let i = 0; i <= Math.ceil(barcode.length / len); i++) {
    const sequence = barcode.slice(i * len, (i + 1) * len);
    for (let s = 0; s < len; s++) {
      if (!sequence[s] || sequence[s] === "?") continue;

      if (instructions[s] && instructions[s] !== sequence[s]) {
        return false;
      }
      instructions[s] = sequence[s];
    }
  }
  return true;
}
