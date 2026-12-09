import readline from "node:readline";

let seed;
let start;
let length;

readline
  .createInterface(process.stdin)
  .on("line", (line) => {
    const [text, value] = line.split(": ");

    if (text === "Seed") seed = value;
    if (text === "Password start") start = +value + 100000000000000;
    if (text === "Password length") length = +value;
  })
  .on("close", () => {
    let step = 1;
    let position = seed.length;
    let letters;

    while (true) {
      // generate enough that we have letters to copy & reverse
      if (seed.length < 30000000) {
        letters = seed.slice(step - 1, 2 * step - 1);
        letters = letters.split("").reverse().join("");
        seed += letters;
      }
      if (position >= start + length) break;
      position += step;
      step++;
    }

    letters = seed.slice(step - 1, 2 * step - 1);
    letters = letters.split("").reverse().join("");

    console.log(letters.slice(start - position, start - position + length));
  });
